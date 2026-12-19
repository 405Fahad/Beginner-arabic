"""Isolated Chrome regression checks for routing, responsive layouts, and progress storage.

Run with ``python3 -m unittest discover -s tests -v``. Chrome is optional for
the standard suite; when it is installed, this test launches a temporary browser
profile and a local static server so no existing student progress is touched.
"""

from __future__ import annotations

import base64
import json
import os
import shutil
import socket
import struct
import subprocess
import tempfile
import threading
import time
import unittest
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ROUTES = ("landing", "home", "vocabulary", "terminology", "rules", "reading", "sarf", "resources", "feedback")
WIDTHS = (320, 375, 390, 768, 1024, 1440, 2560)


def find_chrome() -> str | None:
    configured = os.environ.get("CHROME_BIN")
    candidates = [configured] if configured else []
    candidates.extend(
        shutil.which(name)
        for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome")
    )
    candidates.extend(
        (
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
        )
    )
    return next((candidate for candidate in candidates if candidate and Path(candidate).is_file()), None)


class QuietStaticHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, _format, *_args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except BrokenPipeError:
            # Chrome can cancel the embedded source PDF while changing pages.
            pass


class DevTools:
    def __init__(self, port: int, expected_url_prefix: str):
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list", timeout=5) as response:
            pages = json.loads(response.read().decode())
        page = next(
            item for item in pages
            if item.get("type") == "page" and item.get("url", "").startswith(expected_url_prefix)
        )
        self.port = port
        self.sock = socket.create_connection(("127.0.0.1", port), timeout=5)
        self.sock.settimeout(10)
        parsed = urllib.parse.urlparse(page["webSocketDebuggerUrl"])
        key = base64.b64encode(os.urandom(16)).decode()
        request = (
            f"GET {parsed.path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\n"
            "Upgrade: websocket\r\nConnection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\nSec-WebSocket-Version: 13\r\n"
            f"Origin: http://127.0.0.1:{port}\r\n\r\n"
        )
        self.sock.sendall(request.encode())
        response = bytearray()
        while b"\r\n\r\n" not in response:
            response.extend(self.sock.recv(4096))
        headers, extra = response.split(b"\r\n\r\n", 1)
        if b" 101 " not in headers:
            raise RuntimeError(headers.decode(errors="replace"))
        self.buffer = bytearray(extra)
        self.identifier = 0
        self.events = []
        self.call("Page.enable")
        self.call("Runtime.enable")
        self.call("Log.enable")

    def _receive_exact(self, count: int) -> bytes:
        while len(self.buffer) < count:
            self.buffer.extend(self.sock.recv(max(4096, count - len(self.buffer))))
        result = bytes(self.buffer[:count])
        del self.buffer[:count]
        return result

    def _send_frame(self, payload: str) -> None:
        encoded = payload.encode()
        mask = os.urandom(4)
        size = len(encoded)
        if size < 126:
            header = bytes((0x81, 0x80 | size))
        elif size < 65536:
            header = bytes((0x81, 0x80 | 126)) + struct.pack("!H", size)
        else:
            header = bytes((0x81, 0x80 | 127)) + struct.pack("!Q", size)
        masked = bytes(value ^ mask[index % 4] for index, value in enumerate(encoded))
        self.sock.sendall(header + mask + masked)

    def _receive_frame(self) -> tuple[int, bytes]:
        first, second = self._receive_exact(2)
        size = second & 0x7F
        if size == 126:
            size = struct.unpack("!H", self._receive_exact(2))[0]
        elif size == 127:
            size = struct.unpack("!Q", self._receive_exact(8))[0]
        mask = self._receive_exact(4) if second & 0x80 else None
        payload = self._receive_exact(size)
        if mask:
            payload = bytes(value ^ mask[index % 4] for index, value in enumerate(payload))
        if first & 0x0F == 9:
            self.sock.sendall(bytes((0x8A, len(payload))) + payload)
            return self._receive_frame()
        return first & 0x0F, payload

    def call(self, method: str, params: dict | None = None, timeout: float = 20):
        self.identifier += 1
        request_id = self.identifier
        self._send_frame(json.dumps({"id": request_id, "method": method, "params": params or {}}))
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            self.sock.settimeout(max(0.1, deadline - time.monotonic()))
            opcode, payload = self._receive_frame()
            if opcode == 8:
                raise RuntimeError("Chrome DevTools connection closed")
            if opcode != 1:
                continue
            message = json.loads(payload.decode())
            if message.get("id") == request_id:
                if "error" in message:
                    raise RuntimeError(message["error"])
                return message.get("result", {})
            if "method" in message:
                self.events.append(message)
        raise TimeoutError(method)

    def js(self, expression: str, timeout: float = 30):
        result = self.call(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True, "userGesture": True},
            timeout,
        )
        if result.get("exceptionDetails"):
            details = result["exceptionDetails"]
            exception = details.get("exception", {})
            description = exception.get("description")
            raise AssertionError(description or details.get("text", "JavaScript exception"))
        remote = result.get("result", {})
        return remote.get("value") if "value" in remote else remote.get("description")

    def close(self) -> None:
        try:
            self.sock.close()
        except OSError:
            pass


class BrowserRegressionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        chrome = find_chrome()
        if not chrome:
            raise unittest.SkipTest("Chrome not found; set CHROME_BIN to run browser regressions.")

        cls.profile = tempfile.TemporaryDirectory(prefix="arabic-study-qa-")
        try:
            cls.server = ThreadingHTTPServer(("127.0.0.1", 0), QuietStaticHandler)
        except OSError as error:
            cls.profile.cleanup()
            raise unittest.SkipTest(f"Local browser testing is unavailable: {error}") from error
        cls.server_thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.server_thread.start()
        cls.site_port = cls.server.server_address[1]
        cls.site_url = f"http://127.0.0.1:{cls.site_port}/index.html"
        cls.chrome = subprocess.Popen(
            [
                chrome,
                "--headless=new",
                "--no-sandbox",
                "--disable-gpu",
                "--disable-dev-shm-usage",
                "--disable-background-networking",
                "--no-first-run",
                "--no-default-browser-check",
                "--remote-debugging-port=0",
                f"--user-data-dir={cls.profile.name}",
                f"{cls.site_url}#home",
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        active_port = Path(cls.profile.name) / "DevToolsActivePort"
        deadline = time.monotonic() + 25
        while time.monotonic() < deadline and cls.chrome.poll() is None and not active_port.exists():
            time.sleep(0.1)
        if cls.chrome.poll() is not None or not active_port.exists():
            cls.tearDownClass()
            raise RuntimeError("Chrome did not start; set CHROME_BIN to a working Chrome executable.")
        cls.debug_port = int(active_port.read_text().splitlines()[0])
        prefix = f"http://127.0.0.1:{cls.site_port}/"
        deadline = time.monotonic() + 10
        while True:
            try:
                cls.browser = DevTools(cls.debug_port, prefix)
                break
            except (OSError, StopIteration, urllib.error.URLError):
                if time.monotonic() >= deadline:
                    cls.tearDownClass()
                    raise
                time.sleep(0.1)
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                document = cls.browser.js("({url:location.href,state:document.readyState})")
                if document["url"].startswith(prefix) and document["state"] == "complete":
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)
        cls.browser.js("window.__qaErrors=[]; addEventListener('error', e => __qaErrors.push(e.message)); addEventListener('unhandledrejection', e => __qaErrors.push(String(e.reason))); true")

    @classmethod
    def tearDownClass(cls) -> None:
        browser = getattr(cls, "browser", None)
        if browser:
            browser.close()
        chrome = getattr(cls, "chrome", None)
        if chrome and chrome.poll() is None:
            chrome.terminate()
            try:
                chrome.wait(timeout=5)
            except subprocess.TimeoutExpired:
                chrome.kill()
        server = getattr(cls, "server", None)
        if server:
            server.shutdown()
            server.server_close()
        profile = getattr(cls, "profile", None)
        if profile:
            profile.cleanup()

    def test_public_routes_have_no_horizontal_overflow_or_runtime_errors(self) -> None:
        failures = []
        for width in WIDTHS:
            self.browser.call(
                "Emulation.setDeviceMetricsOverride",
                {"width": width, "height": 900, "deviceScaleFactor": 1, "mobile": width < 700},
            )
            results = self.browser.js(
                """(async () => {
                    const routes=%s, failures=[];
                    for(const route of routes){
                        location.hash='#'+route;
                        const deadline=Date.now()+3500;
                        while(document.body.dataset.currentView!==route&&Date.now()<deadline)
                            await new Promise(resolve=>setTimeout(resolve,25));
                        await new Promise(resolve=>setTimeout(resolve,40));
                        const widthNow=Math.max(document.documentElement.scrollWidth,document.body.scrollWidth);
                        if(document.body.dataset.currentView!==route)failures.push(route+': route did not activate');
                        if(widthNow>innerWidth+1)failures.push(route+': horizontal overflow '+widthNow+' > '+innerWidth);
                    }
                    return{failures,errors:window.__qaErrors.slice()};
                })()""" % json.dumps(ROUTES),
                timeout=55,
            )
            failures.extend(f"{width}px {failure}" for failure in results["failures"])
            failures.extend(f"{width}px browser error: {error}" for error in results["errors"])
        self.assertEqual(failures, [])

    def test_storage_recovery_merge_backup_validation_and_route_dedupe(self) -> None:
        result = self.browser.js(
            """(async () => {
                const tag='?qa='+Date.now();
                const p=await import('/src/storage/progressStore.js'+tag);
                const b=await import('/src/storage/backup.js'+tag);
                const failures=[];
                const assert=(ok,msg)=>{if(!ok)throw new Error(msg)};
                const memory=()=>{const map=new Map();return{map,getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)}};
                try{const shared=memory(),a=p.createProgressStore(shared),c=p.createProgressStore(shared);a.markVocabularyCard('qa-first','known');c.markVocabularyCard('qa-second','known');const saved=JSON.parse(shared.getItem(p.PROGRESS_STORAGE_KEY));assert(saved.vocabulary.masteredIds.includes('qa-first')&&saved.vocabulary.masteredIds.includes('qa-second'),'Concurrent progress was overwritten')}catch(e){failures.push('multi-tab merge: '+e.message)}
                try{const key=p.PROGRESS_STORAGE_KEY,storage=window.localStorage,original=storage.getItem(key);try{storage.setItem(key,JSON.stringify(p.createDefaultProgressState()));const a=p.createProgressStore(),c=p.createProgressStore();a.markVocabularyCard('qa-storage-event-a','known');c.markVocabularyCard('qa-storage-event-b','known');const raw=storage.getItem(key);window.dispatchEvent(new StorageEvent('storage',{key,oldValue:null,newValue:raw,storageArea:storage}));assert(a.getSnapshot().vocabulary.masteredIds.includes('qa-storage-event-b'),'Storage event did not merge the other tab progress')}finally{if(original===null)storage.removeItem(key);else storage.setItem(key,original)}}catch(e){failures.push('cross-tab storage event: '+e.message)}
                try{const s=p.createProgressStore(memory());s.recordRuleQuizAttempt('qa-quiz',2,3);const backup=s.getSnapshot();s.mergeState(backup);s.mergeState(backup);assert(s.getSnapshot().rules.quizzes['qa-quiz'].attempts===1,'Repeated backup duplicated quiz attempts');assert(s.getSnapshot().history.length===1,'Repeated backup duplicated history')}catch(e){failures.push('backup merge idempotence: '+e.message)}
                try{const shared=memory();shared.setItem(p.PROGRESS_STORAGE_KEY,'{broken');const s=p.createProgressStore(shared);s.setLastVisited('reading');const status=s.getPersistenceStatus();assert(status.recoveryCopySaved&&shared.getItem(status.recoveryCopyKey)==='{broken','Corrupt recovery copy missing');assert(JSON.parse(shared.getItem(p.PROGRESS_STORAGE_KEY)).preferences.lastVisited==='reading','Recovery did not allow later saves')}catch(e){failures.push('corrupt storage recovery: '+e.message)}
                try{const blocked={getItem:key=>key===p.PROGRESS_STORAGE_KEY?'{broken':null,setItem:()=>{throw new Error('full storage')}};const s=p.createProgressStore(blocked);s.setLastVisited('reading');assert(blocked.getItem(p.PROGRESS_STORAGE_KEY)==='{broken','Unrecoverable source was overwritten');assert(s.getPersistenceStatus().readOnlyReason==='corrupt-copy-failed','Failed recovery copy did not block writes');assert(b.applyValidatedBackup(s,s.getSnapshot())===false,'Failed backup save was reported as successful')}catch(e){failures.push('failed storage write handling: '+e.message)}
                try{const shared=memory(),future=JSON.stringify({schemaVersion:99,futureData:'keep',preferences:{lastVisited:'home'}});shared.setItem(p.PROGRESS_STORAGE_KEY,future);const s=p.createProgressStore(shared);s.setLastVisited('reading');assert(shared.getItem(p.PROGRESS_STORAGE_KEY)===future,'Future-schema data was overwritten');assert(s.getPersistenceStatus().readOnlyReason==='future-schema','Future schema was not protected')}catch(e){failures.push('future-schema protection: '+e.message)}
                try{const check=b.validateBackupText(JSON.stringify({app:b.BACKUP_APP_ID,formatVersion:99,progress:{schemaVersion:3,vocabulary:{}}}));assert(!check.ok,'Unsupported backup version was accepted')}catch(e){failures.push('backup-version validation: '+e.message)}
                try{const reorder=value=>Array.isArray(value)?value.map(reorder):value&&typeof value==='object'?Object.fromEntries(Object.entries(value).reverse().map(([key,item])=>[key,reorder(item)])):value;const shared=memory();shared.setItem(p.PROGRESS_STORAGE_KEY,JSON.stringify(reorder(p.createDefaultProgressState())));const store=p.createProgressStore(shared);assert(!store.getPersistenceStatus().hadCorruptedRead,'Key order alone was treated as corruption')}catch(e){failures.push('order-independent equality: '+e.message)}
                try{const raw=JSON.parse('{"schemaVersion":3,"rules":{"flashcards":{"__proto__":{"masteredIds":["polluted"]},"constructor":{"masteredIds":["polluted"]}}}}');const state=p.normalizeProgressState(raw);assert(!Object.hasOwn(state.rules.flashcards,'__proto__')&&!Object.hasOwn(state.rules.flashcards,'constructor'),'Unsafe map keys retained');assert({}.polluted===undefined,'Prototype polluted')}catch(e){failures.push('unsafe imported keys: '+e.message)}
                try{const routeModule=await import('/src/router.js'+tag);let count=0;const router=routeModule.createRouter({sections:{},onPageView:()=>count++});await router.navigateTo('home',null,{transition:false});await router.navigateTo('home',null,{transition:false});await router.navigateTo('feedback',null,{transition:false});await router.navigateTo('feedback',null,{transition:false});assert(count===2,'Repeated route generated '+count+' page views')}catch(e){failures.push('route event dedupe: '+e.message)}
                return{failures};
            })()""",
            timeout=45,
        )
        self.assertEqual(result["failures"], [])

    def test_curriculum_audit_reports_candidates_without_mutating_progress(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const key='arabic-study-center:progress:v3';
                const before=localStorage.getItem(key);
                const {runCurriculumAudit,normalizeArabic}=await import('/scripts/curriculum-audit.js?qa='+Date.now());
                const report=await runCurriculumAudit();
                return {
                    readOnly:report.readOnly,
                    progressUnchanged:before===localStorage.getItem(key),
                    counts:report.counts,
                    normalization:{ignoresHarakat:normalizeArabic('مُبْتَدَأ')===normalizeArabic('مبتدأ'),
                        distinguishesAn:normalizeArabic('أَنْ')!==normalizeArabic('إِنَّ')},
                    candidateSample:report.findings.normalizedArabicEnglishCandidateGroups[0]?.[0]||null,
                    conflictSample:report.findings.terminologyMeaningConflicts[0]?.[0]||null,
                    findingCounts:Object.fromEntries(Object.entries(report.findings).map(([name,items])=>[name,items.length]))
                };
            })()""",
            timeout=60,
        )
        self.assertTrue(result["readOnly"])
        self.assertTrue(result["progressUnchanged"])
        self.assertTrue(result["normalization"]["ignoresHarakat"])
        self.assertTrue(result["normalization"]["distinguishesAn"])
        self.assertTrue(result["candidateSample"]["arabic"])
        self.assertTrue(result["candidateSample"]["english"])
        self.assertIn("sourceReference", result["candidateSample"])
        self.assertTrue(result["conflictSample"]["arabic"])
        self.assertTrue(result["conflictSample"]["english"])
        self.assertGreater(result["counts"]["lessons"], 0)
        self.assertEqual(result["counts"]["vocabulary"], 1340)
        self.assertEqual(result["counts"]["sourceVocabulary"], 1086)
        self.assertEqual(result["findingCounts"]["duplicateIdGroups"], 0)
        self.assertEqual(result["findingCounts"]["missingIdentifiers"], 0)
        self.assertEqual(result["findingCounts"]["exactFlashcardPairGroups"], 0)
        self.assertGreater(result["findingCounts"]["normalizedArabicEnglishCandidateGroups"], 0)
        self.assertIn("terminologyMeaningConflicts", result["findingCounts"])
        self.assertEqual(result["findingCounts"]["missingArabicOrEnglish"], 0)
        self.assertEqual(result["findingCounts"]["missingPartAssignment"], 0)
        self.assertEqual(result["findingCounts"]["invalidPartReferences"], 0)
        self.assertEqual(result["findingCounts"]["invalidTaxonomyReferences"], 0)
        self.assertEqual(result["findingCounts"]["missingSourceScopeReference"], 0)
        self.assertEqual(result["findingCounts"]["missingItemLevelSourceCitation"], 0)
        self.assertEqual(result["findingCounts"]["malformedSourceCitation"], 0)

    def test_terminology_alias_migrates_saved_progress_without_losing_position(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createProgressStore,createDefaultProgressState,PROGRESS_STORAGE_KEY}=await import('/src/storage/progressStore.js?term-alias='+Date.now());
                const {default:data}=await import('/data/terminology.js?term-alias='+Date.now());
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?term-alias='+Date.now());
                const removed='term-grammar-terms-a-demonstrative-noun';
                const canonical='term-grammar-terms-demonstrative-pronoun';
                const removedLesson='nested-clauses-term-15';
                const canonicalLesson='nested-clauses-term-04';
                const removedNominal=['term-rules-nominal-mubtada','term-rules-nominal-khabar'];
                const state=createDefaultProgressState();
                state.terminology.masteredIds=[removed,removedLesson,...removedNominal];
                state.terminology.reviewIds=['term-grammar-terms-the-thing-pointed-at'];
                state.preferences.lastTerminologyCardId=removedLesson;
                state.history=[{type:'terminology-card',targetId:removed,label:'Demonstrative noun',at:'2026-12-13T12:00:00.000Z'},
                    {type:'terminology-card',targetId:removedLesson,label:'Explanatory أن',at:'2026-12-13T12:01:00.000Z'},
                    ...removedNominal.map((targetId,index)=>({type:'terminology-card',targetId,label:'Nominal term',at:`2026-12-13T12:0${2+index}:00.000Z`}))];
                const values=new Map([[PROGRESS_STORAGE_KEY,JSON.stringify(state)]]);
                const memory={getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
                const store=createProgressStore(memory);
                const catalog=await createContentRegistry().loadTerminology();
                const migrated=store.resolveTerminologyCardAliases(data.cardIdAliases,catalog.cards.map(card=>card.id));
                const snapshot=store.getSnapshot();
                const combined=catalog.cards.find(card=>card.id===canonicalLesson);
                return {migrated,mastered:snapshot.terminology.masteredIds,review:snapshot.terminology.reviewIds,
                    last:snapshot.preferences.lastTerminologyCardId,historyTargets:snapshot.history.map(item=>item.targetId),
                    canonicalExists:catalog.cards.some(card=>card.id===canonical),removedExists:catalog.cards.some(card=>card.id===removed),
                    canonicalLessonExists:Boolean(combined),removedLessonExists:catalog.cards.some(card=>card.id===removedLesson),
                    lessonExtra:combined?.extra,lessonSource:combined?.sourceReference,
                    nominalAliases:Object.fromEntries(removedNominal.map(id=>[id,data.cardIdAliases[id]])),
                    nominalIdsPresent:removedNominal.map(id=>catalog.cards.some(card=>card.id===id)),
                    secondRun:store.resolveTerminologyCardAliases(data.cardIdAliases,catalog.cards.map(card=>card.id))};
            })()""",
            timeout=30,
        )
        self.assertEqual(result["migrated"], 4)
        self.assertEqual(result["mastered"], ["term-grammar-terms-demonstrative-pronoun", "nested-clauses-term-04",
                                                "term-grammar-terms-the-topic-of-a-nominal-sentence",
                                                "term-grammar-terms-the-predicate-of-a-nominal-sentence"])
        self.assertEqual(result["review"], ["term-grammar-terms-the-thing-pointed-at"])
        self.assertEqual(result["last"], "nested-clauses-term-04")
        self.assertEqual(result["historyTargets"], ["term-grammar-terms-demonstrative-pronoun", "nested-clauses-term-04",
                                                     "term-grammar-terms-the-topic-of-a-nominal-sentence",
                                                     "term-grammar-terms-the-predicate-of-a-nominal-sentence"])
        self.assertTrue(result["canonicalExists"])
        self.assertFalse(result["removedExists"])
        self.assertTrue(result["canonicalLessonExists"])
        self.assertFalse(result["removedLessonExists"])
        self.assertEqual(result["nominalAliases"], {
            "term-rules-nominal-mubtada": "term-grammar-terms-the-topic-of-a-nominal-sentence",
            "term-rules-nominal-khabar": "term-grammar-terms-the-predicate-of-a-nominal-sentence",
        })
        self.assertEqual(result["nominalIdsPresent"], [False, False])
        self.assertIn("430–432", result["lessonExtra"])
        self.assertIn("512–515", result["lessonExtra"])
        self.assertIn("pp. 430–432", result["lessonSource"])
        self.assertIn("pp. 512–515", result["lessonSource"])
        self.assertEqual(result["secondRun"], 0)

    def test_all_vocabulary_duplicate_aliases_migrate_saved_progress(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createProgressStore,createDefaultProgressState,PROGRESS_STORAGE_KEY}=await import('/src/storage/progressStore.js?vocab-alias='+Date.now());
                const {default:data}=await import('/data/vocabulary.js?vocab-alias='+Date.now());
                const {default:source}=await import('/data/fstu-arabic-vocabulary.js?vocab-alias='+Date.now());
                const aliases=Object.entries(data.cardIdAliases);
                const state=createDefaultProgressState();
                state.vocabulary.masteredIds=aliases.filter((_,index)=>index%2===0).map(([id])=>id);
                state.vocabulary.reviewIds=aliases.filter((_,index)=>index%2===1).map(([id])=>id);
                state.preferences.lastVocabularyCardId=aliases.at(-1)[0];
                state.history=aliases.map(([id],index)=>({type:'vocabulary-card',targetId:id,label:'saved card '+index,at:'2026-12-13T12:00:00.000Z'}));
                const values=new Map([[PROGRESS_STORAGE_KEY,JSON.stringify(state)]]);
                const memory={getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
                const store=createProgressStore(memory);
                const validIds=[...data.cards,...source.cards].map(card=>card.id);
                const migrated=store.resolveVocabularyCardAliases(data.cardIdAliases,validIds);
                const snapshot=store.getSnapshot();
                const remaining=[...snapshot.vocabulary.masteredIds,...snapshot.vocabulary.reviewIds,
                    snapshot.preferences.lastVocabularyCardId,...snapshot.history.map(item=>item.targetId)]
                    .filter(id=>Object.hasOwn(data.cardIdAliases,id));
                return {migrated,aliasCount:aliases.length,mastered:snapshot.vocabulary.masteredIds.length,
                    review:snapshot.vocabulary.reviewIds.length,history:snapshot.history.length,
                    last:snapshot.preferences.lastVocabularyCardId,remaining:remaining.length,
                    secondRun:store.resolveVocabularyCardAliases(data.cardIdAliases,validIds)};
            })()""",
            timeout=30,
        )
        self.assertEqual(result["migrated"], 41)
        self.assertEqual(result["aliasCount"], 41)
        self.assertEqual(result["mastered"], 21)
        self.assertEqual(result["review"], 20)
        self.assertEqual(result["history"], 41)
        self.assertEqual(result["last"], "fstu-arabic-u4s1-give-preference")
        self.assertEqual(result["remaining"], 0)
        self.assertEqual(result["secondRun"], 0)

    def test_arabic_runs_keep_whole_phrases_rtl_in_mixed_script(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const readyDeadline=Date.now()+10000;
                while(!location.href.includes('/index.html')&&Date.now()<readyDeadline)
                    await new Promise(resolve=>setTimeout(resolve,20));
                const {setMixedScriptText}=await import('/src/utils/dom.js?arabic-qa='+Date.now());
                const phrase='جَاءَ ثَلَاثَةُ رِجَالٍ، وَزَيْدٌ';
                const mixed='Exercise 18 → Question 7 → Page 2 of 3: '+phrase+'، ١٢.';
                const host=document.createElement('p');
                host.id='__qa-arabic-rendering';
                host.style.cssText='position:fixed;left:16px;top:16px;box-sizing:border-box;width:min(460px,calc(100vw - 32px));margin:0;padding:18px;border:1px solid #d4bc85;border-radius:16px;background:#f7f4eb;color:#11110f;z-index:2147483647;font-size:28px;line-height:1.8;white-space:normal';
                setMixedScriptText(host,mixed);
                document.body.append(host);
                const spans=[...host.querySelectorAll('.arabic-answer-fragment')];
                const computed=spans.map(span=>getComputedStyle(span));
                const arabicText=spans[0]?.textContent||'';
                const textNode=spans[0]?.firstChild;
                const wordRect=(word)=>{
                    const start=arabicText.indexOf(word),range=document.createRange();
                    range.setStart(textNode,start);range.setEnd(textNode,start+word.length);
                    return range.getBoundingClientRect();
                };
                const firstWord=wordRect('جَاءَ'),secondWord=wordRect('ثَلَاثَةُ');
                const pure=document.createElement('p');
                setMixedScriptText(pure,'جَاءَ ثَلَاثَةُ رِجَالٍ');
                document.body.append(pure);
                const pureStyle=getComputedStyle(pure);
                const numberFirst=document.createElement('p');
                setMixedScriptText(numberFirst,'١٢ → جَاءَ ثَلَاثَةُ رِجَالٍ');
                document.body.append(numberFirst);
                const numberFirstDirection=getComputedStyle(numberFirst).direction;
                const result={
                    mixedText:host.textContent,
                    arabicRuns:spans.map(span=>span.textContent),
                    directions:computed.map(style=>style.direction),
                    unicodeBidi:computed.map(style=>style.unicodeBidi),
                    wrapperDirection:host.getAttribute('dir'),
                    pureDirection:pureStyle.direction,
                    numberFirstDirection,
                    firstWordRight:firstWord.right,
                    secondWordRight:secondWord.right,
                    wraps:host.scrollHeight-parseFloat(getComputedStyle(host).paddingTop)-parseFloat(getComputedStyle(host).paddingBottom)>parseFloat(getComputedStyle(host).lineHeight),
                    noHorizontalOverflow:host.scrollWidth<=host.clientWidth+1
                };
                pure.remove();
                numberFirst.remove();
                return result;
            })()""",
            timeout=30,
        )
        self.assertEqual(result["mixedText"], "Exercise 18 → Question 7 → Page 2 of 3: جَاءَ ثَلَاثَةُ رِجَالٍ، وَزَيْدٌ، ١٢.")
        self.assertEqual(result["arabicRuns"], ["جَاءَ ثَلَاثَةُ رِجَالٍ، وَزَيْدٌ، ١٢"])
        self.assertEqual(result["directions"], ["rtl"])
        self.assertEqual(result["unicodeBidi"], ["isolate"])
        self.assertEqual(result["wrapperDirection"], "ltr")
        self.assertEqual(result["pureDirection"], "rtl")
        self.assertEqual(result["numberFirstDirection"], "rtl")
        self.assertGreater(result["firstWordRight"], result["secondWordRight"], "The first Arabic word should appear to the right of the next word.")
        self.assertTrue(result["wraps"], "Long mixed-script text should wrap naturally at word boundaries.")
        self.assertTrue(result["noHorizontalOverflow"], "Arabic wrapping must not cause horizontal overflow.")

        for width, height in ((1440, 900), (390, 844)):
            self.browser.call("Emulation.setDeviceMetricsOverride", {
                "width": width, "height": height, "deviceScaleFactor": 1, "mobile": width < 700
            })
            layout = self.browser.js("""(()=>{
                const host=document.getElementById('__qa-arabic-rendering');
                return {width:host.clientWidth,scrollWidth:host.scrollWidth,innerWidth};
            })()""")
            self.assertLessEqual(layout["scrollWidth"], layout["width"] + 1)
            screenshot = self.browser.call("Page.captureScreenshot", {"format": "png", "captureBeyondViewport": False})
            Path(tempfile.gettempdir(), f"arabic-rendering-{width}.png").write_bytes(
                base64.b64decode(screenshot["data"])
            )
        self.browser.js("document.getElementById('__qa-arabic-rendering')?.remove(); true")

    def test_loaded_flashcards_and_quiz_answer_mappings_are_complete(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?qa='+Date.now());
                const registry=createContentRegistry();
                const [vocabulary,terminology,catalog,manifest]=await Promise.all([
                    registry.loadVocabulary(),registry.loadTerminology(),registry.loadRulesCatalog(),registry.loadManifest()
                ]);
                const lessons=await Promise.all(catalog.lessons.map(meta=>registry.loadRuleLesson(meta.id)));
                const preservedMubtada=terminology.cards.find(card=>card.id==='term-grammar-terms-the-topic-of-a-nominal-sentence');
                const failures=[];
                const globalIds=new Map();
                const registerGlobalId=(name,item)=>{
                    if(!item.id)return;
                    const previous=globalIds.get(item.id);
                    if(previous)failures.push('duplicate learning ID '+item.id+' ('+previous+' and '+name+')');
                    else globalIds.set(item.id,name);
                };
                const checkCards=(name,cards,questionField)=>{
                    const ids=new Set();
                    for(const card of cards||[]){
                        registerGlobalId(name,card);
                        if(!card.id||ids.has(card.id))failures.push(name+': missing or duplicate card ID '+card.id);
                        ids.add(card.id);
                        if(!card[questionField])failures.push(name+': missing prompt '+card.id);
                        if(![card.answer,card.arabic,card.context,card.translit,card.extra,card.english]
                            .some(value=>typeof value==='string'&&value.trim()))
                            failures.push(name+': no answer side '+card.id);
                    }
                };
                checkCards('vocabulary',vocabulary.cards,'english');
                checkCards('terminology',terminology.cards,'english');
                for(const lesson of lessons){
                    registerGlobalId('lesson',lesson);
                    const curriculumParts=lesson.curriculumParts||[];
                    const partIds=new Set(curriculumParts.map(part=>part.id));
                    if(partIds.size!==curriculumParts.length)
                        failures.push(lesson.id+': duplicate curriculum part ID');
                    checkCards(lesson.id,lesson.flashcards,'question');
                    const activities=[...(lesson.flashcards||[]),...(lesson.examples||[]),...(lesson.quiz||[])];
                    for(const activity of activities){
                        if((lesson.examples||[]).includes(activity)||(lesson.quiz||[]).includes(activity))
                            registerGlobalId(lesson.id,activity);
                        if((activity.curriculumPartId&&!partIds.has(activity.curriculumPartId))||
                            (partIds.size>0&&!activity.curriculumPartId))
                            failures.push(lesson.id+': activity points to missing curriculum part '+activity.id+' → '+activity.curriculumPartId);
                    }
                    const exampleIds=new Set();
                    for(const example of lesson.examples||[]){
                        if(!example.id||exampleIds.has(example.id))failures.push(lesson.id+': missing or duplicate example ID '+example.id);
                        exampleIds.add(example.id);
                        if(!example.arabic||!example.english)failures.push(lesson.id+': example lacks Arabic or translation '+example.id);
                    }
                    const quizIds=new Set();
                    const quizPrompts=new Set();
                    for(const question of lesson.quiz||[]){
                        if(!question.id||quizIds.has(question.id)||!question.prompt)
                            failures.push(lesson.id+': missing or duplicate quiz prompt '+question.id);
                        quizIds.add(question.id);
                        const normalizedPrompt=String(question.prompt||'').normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase();
                        if(quizPrompts.has(normalizedPrompt))failures.push(lesson.id+': duplicate quiz prompt text '+question.id);
                        quizPrompts.add(normalizedPrompt);
                        const normalizedUnique=values=>new Set((values||[]).map(value=>String(value||'').normalize('NFC').replace(/\s+/g,' ').trim().toLocaleLowerCase()));
                        if(Array.isArray(question.choices)&&normalizedUnique(question.choices).size!==question.choices.length)
                            failures.push(lesson.id+': duplicate quiz choice '+question.id);
                        if(Array.isArray(question.acceptedAnswers)&&normalizedUnique(question.acceptedAnswers).size!==question.acceptedAnswers.length)
                            failures.push(lesson.id+': duplicate accepted answer '+question.id);
                        const valid=question.type==='text'
                            ? (Array.isArray(question.acceptedAnswers)&&question.acceptedAnswers.length>0)||Boolean(question.answerText)
                            : Array.isArray(question.choices)&&question.choices.length>0&&
                                (Number.isInteger(question.answer)
                                    ? question.answer>=0&&question.answer<question.choices.length
                                    : question.choices.includes(question.answer));
                        if(!valid)failures.push(lesson.id+': invalid quiz answer mapping '+question.id);
                    }
                }
                const lessonIds=new Set(lessons.map(lesson=>lesson.id));
                const lessonById=new Map(lessons.map(lesson=>[lesson.id,lesson]));
                const checkTaxonomy=nodes=>{
                    for(const node of nodes||[]){
                        for(const id of node.lessonIds||[])
                            if(!lessonIds.has(id))failures.push('taxonomy references missing lesson '+id);
                        if(node.curriculumLessonId){
                            const lesson=lessonById.get(node.curriculumLessonId);
                            if(!lesson)failures.push('taxonomy references missing curriculum lesson '+node.curriculumLessonId);
                            else{
                                const validParts=new Set((lesson.curriculumParts||[]).map(part=>part.id));
                                const validateCurriculumNodes=parts=>{
                                    for(const part of parts||[]){
                                        if(!validParts.has(part.id))failures.push('taxonomy references missing curriculum part '+lesson.id+'~'+part.id);
                                        validateCurriculumNodes(part.children);
                                    }
                                };
                                validateCurriculumNodes(node.curriculumNodes);
                            }
                        }
                        checkTaxonomy(node.children);
                    }
                };
                checkTaxonomy(catalog.taxonomy);
                const catalogCountMismatches=catalog.lessons.filter(meta=>{
                    const lesson=lessons.find(item=>item.id===meta.id);
                    return !lesson||meta.counts?.flashcards!==lesson.flashcards.length||
                        meta.counts?.quiz!==lesson.quiz.length||meta.counts?.examples!==lesson.examples.length;
                }).map(meta=>meta.id);
                const sourceVocabulary=vocabulary.cards.filter(card=>card.tags?.includes('fstu-arabic'));
                const sourceUnits=Object.fromEntries(Array.from({length:6},(_,index)=>{
                    const unit=index+1;
                    return[String(unit),sourceVocabulary.filter(card=>card.tags.includes('unit-'+unit)).length];
                }));
                const sourceVocabularyIds=new Set(sourceVocabulary.map(card=>card.id));
                const nominalQuiz=lessons.find(lesson=>lesson.id==='nominal-sentence-mastery')?.quiz||[];
                const tarkibAnswers=Object.fromEntries(['tarkib-free-own','tarkib-free-kana'].map(id=>[
                    id,nominalQuiz.find(question=>question.id===id)?.acceptedAnswers||[]
                ]));
                if(sourceVocabularyIds.size!==sourceVocabulary.length)failures.push('duplicate FSTU Arabic vocabulary IDs');
                for(const card of sourceVocabulary){
                    if(!card.sourceReference||!card.extra.includes('p. '))failures.push('FSTU source card lacks page citation '+card.id);
                }
                return{counts:{vocabulary:vocabulary.cards.length,terminology:terminology.cards.length,
                    vocabularyCategories:vocabulary.categories.length,vocabularyManifest:manifest.vocabulary.cardCount,
                    vocabularyCategoryManifest:manifest.vocabulary.categoryCount,sourceVocabulary:sourceVocabulary.length,
                    sourceVocabularyCategoryCount:new Set(sourceVocabulary.map(card=>card.category)).size,sourceUnits,
                    terminologyGroups:new Set(terminology.cards.map(card=>card.category)).size,
                    terminologyManifest:manifest.terminology.cardCount,
                    terminologyGroupsManifest:manifest.terminology.groupCount,
                    preservedLessonTerm:Boolean(preservedMubtada&&preservedMubtada.extra.includes('مَعْرِفَةٌ')&&
                        preservedMubtada.category==='Jumla Ismiyyah'&&preservedMubtada.sourceReference?.includes('p. 63')),
                    lessons:lessons.length,flashcards:lessons.reduce((sum,lesson)=>sum+lesson.flashcards.length,0),
                    quizzes:lessons.reduce((sum,lesson)=>sum+lesson.quiz.length,0),
                    examples:lessons.reduce((sum,lesson)=>sum+lesson.examples.length,0)},
                    tarkibAnswers,
                    catalogCountMismatches,failures};
            })()""",
            timeout=45,
        )
        self.assertEqual(result["failures"], [])
        self.assertEqual(result["catalogCountMismatches"], [])
        self.assertEqual(result["counts"]["vocabulary"], 1340)
        self.assertEqual(result["counts"]["vocabularyCategories"], 20)
        self.assertEqual(result["counts"]["vocabularyManifest"], 1340)
        self.assertEqual(result["counts"]["vocabularyCategoryManifest"], 20)
        self.assertEqual(result["counts"]["sourceVocabulary"], 1086)
        self.assertEqual(result["counts"]["sourceVocabularyCategoryCount"], 6)
        self.assertEqual(result["counts"]["sourceUnits"], {"1": 197, "2": 298, "3": 298, "4": 83, "5": 116, "6": 94})
        self.assertEqual(result["counts"]["terminology"], 350)
        self.assertEqual(result["counts"]["terminologyGroups"], 51)
        self.assertEqual(result["counts"]["terminologyManifest"], result["counts"]["terminology"])
        self.assertEqual(result["counts"]["terminologyGroupsManifest"], result["counts"]["terminologyGroups"])
        self.assertTrue(result["counts"]["preservedLessonTerm"])
        self.assertEqual(result["counts"]["lessons"], 9)
        self.assertEqual(result["counts"]["flashcards"], 816)
        self.assertEqual(result["counts"]["quizzes"], 412)
        self.assertEqual(result["counts"]["examples"], 405)
        self.assertEqual(result["tarkibAnswers"], {
            "tarkib-free-own": ["مبتدأ مرفوع خبر مرفوع", "mubtada marfoo khabar marfoo"],
            "tarkib-free-kana": ["فعل ناقص اسم كان مرفوع خبر كان منصوب"],
        })

    def test_legacy_lesson_records_inherit_current_source_scope_without_overwriting_exact_citations(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?source-scope='+Date.now());
                const registry=createContentRegistry();
                const [nominal,verbal]=await Promise.all([
                    registry.loadRuleLesson('nominal-sentence-mastery'),
                    registry.loadRuleLesson('verbal-sentence-slots')
                ]);
                const nominalLegacy=nominal.flashcards.find(card=>card.id.endsWith('own-definition'));
                const nominalExact=nominal.quiz.find(card=>card.id==='source-mubtada-category');
                const verbalLegacy=verbal.flashcards.find(card=>card.id.includes('fc-')&&card.curriculumPartId==='part-1'&&card.sourceReference?.includes('FSTU Nahw'));
                return {
                    nominalScope:nominalLegacy?.sourceScopeReference||'',
                    nominalLegacySource:nominalLegacy?.sourceReference||'',
                    nominalExact:nominalExact?.sourceReference||'',
                    verbalScope:verbalLegacy?.sourceScopeReference||'',
                    verbalSource:verbalLegacy?.sourceReference||''
                };
            })()""",
            timeout=45,
        )
        self.assertIn("FSTU Arabic", result["nominalScope"])
        self.assertIn("63", result["nominalScope"])
        self.assertIn("FSTU Nahw", result["nominalLegacySource"])
        self.assertIn("34", result["nominalLegacySource"])
        self.assertIn("FSTU Arabic", result["verbalScope"])
        self.assertIn("85", result["verbalScope"])
        self.assertIn("FSTU Nahw", result["verbalSource"])
        self.assertIn("p. 63", result["nominalExact"])

    def test_fstu_phrase_update_is_scoped_cited_and_progress_compatible(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?phrases='+Date.now());
                const registry=createContentRegistry();
                const [catalog,lesson]=await Promise.all([
                    registry.loadRulesCatalog(),registry.loadRuleLesson('unit-3-phrases-mastery')
                ]);
                const expected=['introduction','part-1','part-2','part-3','part-4','part-5',
                    'part-6-1-2','part-6-3-10','part-6-11-19','part-6-tens','part-6-compounds','part-6-ordinals',
                    'supplement-nested-phrases','supplement-irab','s2-introduction','s2-part-1','s2-part-2','s2-supplement'];
                const items=[...(lesson?.flashcards||[]),...(lesson?.quiz||[]),...(lesson?.examples||[])];
                const node=catalog.taxonomy.flatMap(group=>group.children||[]).find(child=>child.id==='phrases');
                const newCards=(lesson?.flashcards||[]).filter(card=>card.id.startsWith('u3-2024-'));
                const newExamples=(lesson?.examples||[]).filter(example=>example.id.startsWith('u3-2024-'));
                const newQuestions=(lesson?.quiz||[]).filter(question=>question.id.startsWith('u3-2024-'));
                const newTerms=(lesson?.terminologyCards||[]).filter(card=>card.id.startsWith('term-rules-unit3-2024-'));
                const numberTerm=lesson?.terminologyCards?.find(card=>card.id==='term-rules-u3-full-tamyeez');
                const oldCards=(lesson?.flashcards||[]).filter(card=>card.id.startsWith('unit3-phrase-'));
                return {
                    found:Boolean(lesson&&node),
                    partIds:(lesson?.curriculumParts||[]).map(part=>part.id),
                    taxonomyPartIds:(function flatten(parts){return (parts||[]).flatMap(part=>[part.id,...flatten(part.children)])})(node?.curriculumNodes),
                    counts:{cards:lesson?.flashcards?.length,quiz:lesson?.quiz?.length,examples:lesson?.examples?.length,
                        newCards:newCards.length,newExamples:newExamples.length,newQuestions:newQuestions.length,newTerms:newTerms.length},
                    unscoped:items.filter(item=>!expected.includes(item.curriculumPartId)).map(item=>item.id),
                    uncitedCards:newCards.filter(card=>!card.sourceReference||!card.sourceReference.includes('2024')).map(card=>card.id),
                    uncitedExamples:newExamples.filter(example=>!example.sourceReference||!example.english).map(example=>example.id),
                    uncitedQuestions:newQuestions.filter(question=>!question.sourceReference||!question.feedback).map(question=>question.id),
                    uncitedTerms:newTerms.filter(term=>!term.sourceReference||!term.extra).map(term=>term.id),
                    numberTermCitation:numberTerm?.sourceReference,
                    truncatedSourceCitations:(lesson?.terminologyCards||[]).filter(term=>/p{1,2}\.$/.test(term.sourceReference||'')).map(term=>term.id),
                    stalePages:oldCards.filter(card=>card.page!==null&&
                        (!String(card.sourceReference||'').includes('FSTU Arabic, First Edition, Third Print (2024)')||
                            !String(card.sourceReference||'').includes('p. '+card.page+'.'))).map(card=>card.id),
                    stableIds:['unit3-phrase-intro-definition','unit3-phrase-desc-nonhuman','unit3-phrase-dem-rules',
                        'unit3-phrase-conj-wa','unit3-phrase-app-definition','unit3-phrase-poss-nested']
                        .filter(id=>!oldCards.some(card=>card.id===id))
                };
            })()""",
            timeout=30,
        )
        self.assertTrue(result["found"])
        expected_parts = ["introduction", "part-1", "part-2", "part-3", "part-4", "part-5",
                          "part-6", "part-6-1-2", "part-6-3-10", "part-6-11-19", "part-6-tens",
                          "part-6-compounds", "part-6-ordinals", "supplement-nested-phrases", "supplement-irab",
                          "section-2", "s2-introduction", "s2-part-1", "s2-part-2", "s2-supplement"]
        self.assertEqual(result["partIds"], expected_parts)
        self.assertEqual(result["taxonomyPartIds"], expected_parts)
        self.assertEqual(result["counts"], {"cards": 238, "quiz": 94, "examples": 116,
                                             "newCards": 51, "newExamples": 77, "newQuestions": 40, "newTerms": 12})
        self.assertEqual(result["unscoped"], [])
        self.assertEqual(result["uncitedCards"], [])
        self.assertEqual(result["uncitedExamples"], [])
        self.assertEqual(result["uncitedQuestions"], [])
        self.assertEqual(result["uncitedTerms"], [])
        self.assertEqual(result["numberTermCitation"], "FSTU Arabic, Unit 3 Section 1, pp. 203–209.")
        self.assertEqual(result["truncatedSourceCitations"], [])
        self.assertEqual(result["stalePages"], [])
        self.assertEqual(result["stableIds"], [])

    def test_unit_three_dhu_forms_table_renders_scoped_to_part_five(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?dhu-table='+Date.now());
                const registry=createContentRegistry();
                const lesson=await registry.loadRuleLesson('unit-3-phrases-mastery');
                const fiveNouns=(lesson.referenceTables||[]).find(table=>table.curriculumPartId==='part-5'&&table.caption.includes('p. 183'));
                const fam=(lesson.referenceTables||[]).find(table=>table.curriculumPartId==='part-5'&&table.caption.includes('two forms of فَم'));
                const target=(lesson.referenceTables||[]).find(table=>table.curriculumPartId==='part-5'&&table.caption.includes('p. 184'));
                location.hash='#rules/unit-3-phrases-mastery~part-5';
                const deadline=Date.now()+5000;
                while((document.body.dataset.currentView!=='rules'||
                    document.getElementById('rule-title')?.textContent!=='Part 5 — Possessive Phrases'||
                    !document.querySelector('#rule-detail:not([hidden])'))&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const table=[...document.querySelectorAll('#rule-agreement-table table')]
                    .find(item=>item.querySelector('caption')?.textContent===target?.caption);
                const fiveNounsTable=[...document.querySelectorAll('#rule-agreement-table table')]
                    .find(item=>item.querySelector('caption')?.textContent===fiveNouns?.caption);
                const famTable=[...document.querySelectorAll('#rule-agreement-table table')]
                    .find(item=>item.querySelector('caption')?.textContent===fam?.caption);
                return {
                    caption:table?.querySelector('caption')?.textContent||'',
                    rows:[...(table?.querySelectorAll('tbody tr')||[])].map(row=>[...row.cells].map(cell=>cell.textContent.trim())),
                    fiveNounsRows:[...(fiveNounsTable?.querySelectorAll('tbody tr')||[])].map(row=>[...row.cells].map(cell=>cell.textContent.trim())),
                    famRows:[...(famTable?.querySelectorAll('tbody tr')||[])].map(row=>[...row.cells].map(cell=>cell.textContent.trim())),
                    route:location.hash,
                    aria:table?.querySelector('tbody tr td[lang="ar"]')?.getAttribute('dir')||'',
                    counts:{cards:lesson.flashcards.length,quiz:lesson.quiz.length,examples:lesson.examples.length}
                };
            })()""",
            timeout=20,
        )
        self.assertIn("The و in أُولُوا and أُولَات is written but not pronounced.", result["caption"])
        self.assertEqual(len(result["rows"]), 8)
        self.assertEqual(result["rows"][0], ["Masculine", "Singular", "ذُو", "ذَا", "ذِي"])
        self.assertEqual(result["rows"][-1], ["Feminine", "Plural · أُولَاتُ / أُولَاتِ", "أُولَاتُ", "أُولَاتِ", "أُولَاتِ"])
        self.assertEqual(result["fiveNounsRows"], [
            ["مَرْفُوعٌ · nominative", "وَاو", "أَبُو بَكْرٍ"],
            ["مَنْصُوبٌ · accusative", "أَلِف", "أَبَا بَكْرٍ"],
            ["مَجْرُورٌ · genitive", "يَاء", "أَبِي بَكْرٍ"],
        ])
        self.assertEqual(result["famRows"], [
            ["مَرْفُوعٌ · nominative", "فَمُ خَالِدٍ", "فُو خَالِدٍ"],
            ["مَنْصُوبٌ · accusative", "فَمَ خَالِدٍ", "فَا خَالِدٍ"],
            ["مَجْرُورٌ · genitive", "فَمِ خَالِدٍ", "فِي خَالِدٍ"],
        ])
        self.assertEqual(result["aria"], "auto")
        self.assertEqual(result["counts"], {"cards": 238, "quiz": 94, "examples": 116})

    def test_word_foundations_course_keeps_original_unit_sequence_scoped(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?u1='+Date.now());
                const registry=createContentRegistry();
                const [catalog,lesson]=await Promise.all([
                    registry.loadRulesCatalog(),registry.loadRuleLesson('word-foundations')
                ]);
                const expected=['introduction','part-1','part-2','part-3','supplement-derived-nouns'];
                const node=catalog.taxonomy.flatMap(group=>group.children||[])
                    .find(child=>child.id==='word-foundations');
                const scoped=[...(lesson?.flashcards||[]),...(lesson?.quiz||[]),...(lesson?.examples||[])];
                return {
                    found:Boolean(lesson&&node),
                    partIds:(lesson?.curriculumParts||[]).map(part=>part.id),
                    taxonomyPartIds:(node?.curriculumNodes||[]).map(part=>part.id),
                    unscoped:scoped.filter(item=>!expected.includes(item.curriculumPartId)).map(item=>item.id),
                    cardsByPart:expected.map(id=>lesson.flashcards.filter(card=>card.curriculumPartId===id).length),
                    quizByPart:expected.map(id=>lesson.quiz.filter(question=>question.curriculumPartId===id).length),
                    exampleByPart:expected.map(id=>lesson.examples.filter(example=>example.curriculumPartId===id).length),
                    termCount:lesson.terminologyCards.length,
                    declinableTerm:lesson.terminologyCards.find(term=>term.arabic==='مُنْصَرِفٌ'),
                    derivedNounTerm:lesson.terminologyCards.find(term=>term.arabic==='مُشْتَقٌّ'),
                    derivedNounCard:lesson.flashcards.find(card=>card.question.includes('term does the Unit 1 supplement')),
                    derivedNounQuiz:lesson.quiz.find(question=>question.prompt.includes('Which term names a derived noun')),
                    adjectivePluralCard:lesson.flashcards.find(card=>card.question.startsWith('Which common broken-plural patterns')),
                    adjectivePluralQuiz:lesson.quiz.find(question=>question.prompt.includes('Which option matches the three common broken-plural patterns')),
                    pluralListCard:lesson.flashcards.find(card=>card.question.includes('print every adjective plural')),
                    pluralListQuiz:lesson.quiz.find(question=>question.prompt.includes('vocabulary-list note say about adjective plurals')),
                    appendedCardId:lesson.flashcards.at(-1)?.id,
                    appendedQuizId:lesson.quiz.at(-1)?.id,
                    source:lesson?.sourceReferences?.[0]||''
                };
            })()""",
            timeout=30,
        )
        expected = ["introduction", "part-1", "part-2", "part-3", "supplement-derived-nouns"]
        self.assertTrue(result["found"])
        self.assertEqual(result["partIds"], expected)
        self.assertEqual(result["taxonomyPartIds"], expected)
        self.assertEqual(result["unscoped"], [])
        self.assertEqual(result["cardsByPart"], [7, 32, 29, 5, 21])
        self.assertEqual(result["quizByPart"], [3, 25, 21, 2, 13])
        self.assertEqual(result["exampleByPart"], [1, 6, 13, 4, 12])
        self.assertEqual(result["termCount"], 37)
        self.assertEqual(result["declinableTerm"]["id"], "word-foundations-term-37")
        self.assertIn("p. 29", result["declinableTerm"]["extra"])
        self.assertEqual(result["derivedNounTerm"]["id"], "word-foundations-term-34")
        self.assertEqual(result["derivedNounCard"]["id"], "word-foundations-fc-61")
        self.assertEqual(result["derivedNounQuiz"]["id"], "word-foundations-q-32")
        self.assertEqual(result["adjectivePluralCard"]["id"], "word-foundations-fc-62")
        self.assertEqual(result["adjectivePluralQuiz"]["id"], "word-foundations-q-33")
        self.assertEqual(result["pluralListCard"]["id"], "word-foundations-fc-92")
        self.assertEqual(result["pluralListCard"]["page"], "52")
        self.assertEqual(result["pluralListQuiz"]["id"], "word-foundations-q-58")
        self.assertEqual(result["pluralListQuiz"]["page"], "52")
        self.assertEqual(result["appendedCardId"], "word-foundations-fc-94")
        self.assertEqual(result["appendedQuizId"], "word-foundations-q-64")
        self.assertIn("pp. 15–59", result["source"])

    def test_verbal_p110_summary_table_renders_on_parent_part_only(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?p110-summary='+Date.now());
                const registry=createContentRegistry();
                const lesson=await registry.loadRuleLesson('verbal-sentence-slots');
                const expected=(lesson?.referenceTables||[]).find(table=>table.caption?.includes('p. 110'));
                const waitForRules=async()=>{
                    const deadline=Date.now()+5000;
                    while((document.body.dataset.currentView!=='rules'||
                        !document.querySelector('#rule-detail:not([hidden])'))&&Date.now()<deadline)
                        await new Promise(resolve=>setTimeout(resolve,25));
                    await new Promise(resolve=>setTimeout(resolve,30));
                };
                location.hash='#rules/verbal-sentence-slots~source-part-1';
                await waitForRules();
                const parentTable=[...document.querySelectorAll('#rule-agreement-table table')]
                    .find(table=>table.querySelector('caption')?.textContent===expected?.caption);
                const parentRows=parentTable?.querySelectorAll('tbody tr').length||0;
                location.hash='#rules/verbal-sentence-slots~part-9';
                await waitForRules();
                const childTable=[...document.querySelectorAll('#rule-agreement-table table')]
                    .some(table=>table.querySelector('caption')?.textContent===expected?.caption);
                return {found:Boolean(expected),sourceRows:expected?.rows?.length||0,parentRows,childTable,
                    errors:(window.__qaErrors||[]).slice()};
            })()""",
            timeout=20,
        )
        self.assertTrue(result["found"])
        self.assertEqual(result["sourceRows"], 11)
        self.assertEqual(result["parentRows"], 11)
        self.assertFalse(result["childTable"])
        self.assertEqual(result["errors"], [])

    def test_verbal_p121_exception_charts_render_on_additional_rules(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?p121-exception='+Date.now());
                const registry=createContentRegistry();
                const lesson=await registry.loadRuleLesson('verbal-sentence-slots');
                const expected=(lesson?.referenceTables||[]).filter(table=>table.caption?.includes('p. 121'));
                const waitForRules=async()=>{
                    const deadline=Date.now()+5000;
                    while((document.body.dataset.currentView!=='rules'||
                        !document.querySelector('#rule-detail:not([hidden])'))&&Date.now()<deadline)
                        await new Promise(resolve=>setTimeout(resolve,25));
                    await new Promise(resolve=>setTimeout(resolve,30));
                };
                location.hash='#rules/verbal-sentence-slots~additional-rules';
                await waitForRules();
                const rendered=[...document.querySelectorAll('#rule-agreement-table table')]
                    .filter(table=>expected.some(item=>table.querySelector('caption')?.textContent===item.caption));
                return {expected:expected.length,rendered:rendered.length,
                    rows:rendered.map(table=>table.querySelectorAll('tbody tr').length),
                    errors:(window.__qaErrors||[]).slice()};
            })()""",
            timeout=20,
        )
        self.assertEqual(result["expected"], 2)
        self.assertEqual(result["rendered"], 2)
        self.assertEqual(result["rows"], [3, 2])
        self.assertEqual(result["errors"], [])

    def test_personal_pronoun_reference_tables_match_printed_parts_and_render_scoped(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?pronoun-tables='+Date.now());
                const registry=createContentRegistry();
                const [lesson,legacyNominal,legacyVerbal]=await Promise.all([
                    registry.loadRuleLesson('personal-pronouns'),
                    registry.loadRuleLesson('nominal-sentence-mastery'),
                    registry.loadRuleLesson('verbal-sentence-slots')
                ]);
                const tables=lesson?.referenceTables||[];
                const result={
                    tables:tables.map(table=>({part:table.curriculumPartId,caption:table.caption,headers:table.headers,
                        rows:table.rows.length,first:table.rows[0],last:table.rows.at(-1)})),
                    forms:{nominative:tables[0]?.rows[13]?.[1],accusativeI:tables[1]?.rows[12],
                        genitiveMy:tables[2]?.rows[12],genitiveWe:tables[2]?.rows[13]},
                    legacy:{nominalCaption:legacyNominal?.agreementTable?.caption,
                        nominalRows:legacyNominal?.agreementTable?.rows?.length,
                        verbalCaptions:(legacyVerbal?.referenceTables||[]).map(table=>table.caption),
                        verbalRows:(legacyVerbal?.referenceTables||[]).map(table=>table.rows.length)}
                };
                const rendered=[];
                for(const part of ['part-1','part-2','part-3']){
                    location.hash='#rules/personal-pronouns~'+part;
                    const deadline=Date.now()+5000;
                    while((document.body.dataset.currentView!=='rules'||
                        !document.querySelector('#rule-detail:not([hidden])'))&&Date.now()<deadline)
                        await new Promise(resolve=>setTimeout(resolve,25));
                    await new Promise(resolve=>setTimeout(resolve,30));
                    const target=(lesson.referenceTables||[]).find(table=>table.curriculumPartId===part);
                    const table=[...document.querySelectorAll('#rule-agreement-table table')]
                        .find(item=>item.querySelector('caption')?.textContent===target?.caption);
                    rendered.push({part,found:Boolean(table),rowCount:table?.querySelectorAll('tbody tr').length||0,
                        caption:table?.querySelector('caption')?.textContent||''});
                }
                result.rendered=rendered;
                return result;
            })()""",
            timeout=45,
        )
        self.assertEqual([table["part"] for table in result["tables"]], ["part-1", "part-2", "part-3", "supplement"])
        self.assertEqual([table["rows"] for table in result["tables"]], [14, 14, 14, 4])
        self.assertIn("p. 299", result["tables"][0]["caption"])
        self.assertIn("p. 326", result["tables"][1]["caption"])
        self.assertIn("p. 334", result["tables"][2]["caption"])
        self.assertEqual(result["forms"]["nominative"], "نَحْنُ")
        self.assertEqual(result["forms"]["accusativeI"], ["I / Me", "إِنِّي", "سَمِعْتُنِي", "نِي", "الْمُتَكَلِّمُ"])
        self.assertEqual(result["forms"]["genitiveMy"], ["My / Me", "لِي / لِيَ", "رَبِّي", "ي", "الْمُتَكَلِّمُ"])
        self.assertEqual(result["forms"]["genitiveWe"], ["Our / Us", "لَنَا", "رَبُّنَا", "نَا", "الْمُتَكَلِّمُونَ"])
        self.assertEqual([item["found"] for item in result["rendered"]], [True, True, True])
        self.assertEqual([item["rowCount"] for item in result["rendered"]], [14, 14, 14])
        self.assertIn("Legacy FSTU Nahw", result["legacy"]["nominalCaption"])
        self.assertEqual(result["legacy"]["nominalRows"], 14)
        self.assertEqual(result["legacy"]["verbalRows"], [11, 14, 14, 14, 3, 2])
        self.assertEqual(sum("Legacy FSTU Nahw" in caption for caption in result["legacy"]["verbalCaptions"]), 3)
        self.assertEqual(len(result["legacy"]["verbalCaptions"]), 6)

        self.browser.call("Emulation.setDeviceMetricsOverride", {
            "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True
        })
        mobile = self.browser.js(
            """(async()=>{
                location.hash='#rules/personal-pronouns~part-2';
                const deadline=Date.now()+5000;
                while(document.getElementById('rule-title')?.textContent!=='Part 2 — مَنْصُوبٌ Pronouns'&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const box=document.getElementById('rule-agreement-table');
                return {viewport:innerWidth,containerWidth:box.clientWidth,tableWidth:box.scrollWidth,
                    overflowX:getComputedStyle(box).overflowX,
                    bodyWidth:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)};
            })()""",
            timeout=15,
        )
        self.assertIn(mobile["overflowX"], ("auto", "scroll"))
        self.assertGreater(mobile["tableWidth"], mobile["containerWidth"])
        self.assertLessEqual(mobile["bodyWidth"], mobile["viewport"] + 1)
        self.browser.call("Emulation.setDeviceMetricsOverride", {
            "width": 1440, "height": 900, "deviceScaleFactor": 1, "mobile": False
        })

    def test_unit5_relative_pronoun_table_renders_only_in_its_scoped_lesson(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?relative-table='+Date.now());
                const registry=createContentRegistry();
                const lesson=await registry.loadRuleLesson('nested-clauses');
                const expected=lesson.referenceTables.find(table=>table.curriculumPartId==='s2-introduction');
                location.hash='#rules/nested-clauses~s2-introduction';
                const deadline=Date.now()+5000;
                while((document.body.dataset.currentView!=='rules'||
                    !document.querySelector('#rule-detail:not([hidden])'))&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const table=[...document.querySelectorAll('#rule-agreement-table table')]
                    .find(item=>item.querySelector('caption')?.textContent===expected.caption);
                const scoped=lesson.flashcards.filter(card=>card.curriculumPartId==='s2-introduction');
                const sourceCards=scoped.filter(card=>card.page===476);
                document.querySelector('[data-lesson-tab=\"flashcards\"]')?.click();
                await new Promise(resolve=>setTimeout(resolve,50));
                return {
                    found:Boolean(table),
                    rows:[...(table?.querySelectorAll('tbody tr')||[])].map(row=>[...row.cells].map(cell=>cell.textContent.trim())),
                    cards:scoped.length,
                    sourceCards:sourceCards.length,
                    uncitedSourceCards:sourceCards.filter(card=>!card.sourceReference).map(card=>card.id),
                    counter:document.getElementById('rule-card-counter')?.textContent||'',
                    errors:(window.__qaErrors||[]).slice()
                };
            })()""",
            timeout=20,
        )
        self.assertTrue(result["found"])
        self.assertEqual(len(result["rows"]), 6)
        self.assertEqual(result["rows"][0], ["Masculine", "مُفْرَدٌ", "الَّذِي"])
        self.assertEqual(result["rows"][-1], ["Feminine", "جَمْعٌ", "اللَّاتِي / اللَّائِي"])
        self.assertEqual(result["cards"], 6)
        self.assertEqual(result["sourceCards"], 4)
        self.assertEqual(result["uncitedSourceCards"], [])
        self.assertEqual(result["counter"], "Card 1 of 6")
        self.assertEqual(result["errors"], [])

    def test_word_foundations_part_route_renders_scoped_study_modes(self) -> None:
        result = self.browser.js(
            """(async()=>{
                location.hash='#rules/word-foundations~part-2';
                const deadline=Date.now()+5000;
                while((document.body.dataset.currentView!=='rules'||
                    document.getElementById('rule-title')?.textContent!=='Part 2 — Verbs')&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const title=document.getElementById('rule-title')?.textContent||'';
                const explanation=document.getElementById('rule-explanation')?.textContent||'';
                document.querySelector('[data-lesson-tab="flashcards"]')?.click();
                const cardCounter=document.getElementById('rule-card-counter')?.textContent||'';
                document.querySelector('[data-lesson-tab="quiz"]')?.click();
                return {
                    view:document.body.dataset.currentView,title,
                    explainsVoTING:explanation.includes('VoTING'),
                    cardCounter,
                    quizQuestions:document.querySelectorAll('#rule-quiz-form .quiz-question').length,
                    errors:(window.__qaErrors||[]).slice()
                };
            })()""",
            timeout=15,
        )
        self.assertEqual(result["view"], "rules")
        self.assertEqual(result["title"], "Part 2 — Verbs")
        self.assertTrue(result["explainsVoTING"])
        self.assertEqual(result["cardCounter"], "Card 1 of 29")
        self.assertEqual(result["quizQuestions"], 21)
        self.assertEqual(result["errors"], [])

    def test_verbal_additional_rules_are_integrated_as_unit_two_part_two(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?verbal-additional='+Date.now());
                const registry=createContentRegistry();
                const [catalog,lesson]=await Promise.all([
                    registry.loadRulesCatalog(),registry.loadRuleLesson('verbal-sentence-slots')
                ]);
                const node=catalog.taxonomy.flatMap(group=>group.children||[])
                    .find(child=>child.id==='verbal-sentences');
                const partIds=(lesson?.curriculumParts||[]).map(part=>part.id);
                const selected=[...(lesson?.flashcards||[]),...(lesson?.quiz||[]),...(lesson?.examples||[])]
                    .filter(item=>item.curriculumPartId==='additional-rules');
                return {
                    found:Boolean(node),partRegistered:partIds.includes('additional-rules'),
                    taxonomyNode:(node?.curriculumNodes||[]).find(part=>part.id==='additional-rules')||null,
                    cards:selected.filter(item=>item.id.includes('-fc-')).length,
                    quiz:selected.filter(item=>item.id.includes('-q-')).length,
                    examples:selected.filter(item=>item.id.includes('-ex-')).length,
                    source:(lesson?.sourceReferences||[]).find(item=>item.includes('pp. 111–124'))||''
                };
            })()""",
            timeout=30,
        )
        self.assertTrue(result["found"])
        self.assertTrue(result["partRegistered"])
        self.assertEqual(result["taxonomyNode"]["title"], "Part 2 — Additional Rules")
        self.assertEqual(result["taxonomyNode"]["cardCount"], 28)
        self.assertEqual(result["taxonomyNode"]["quizCount"], 17)
        self.assertEqual((result["cards"], result["quiz"], result["examples"]), (28, 17, 53))
        self.assertIn("pp. 111–124", result["source"])

    def test_verbal_additional_rules_route_renders_scoped_study_modes(self) -> None:
        result = self.browser.js(
            """(async()=>{
                location.hash='#rules/verbal-sentence-slots~additional-rules';
                const deadline=Date.now()+5000;
                while((document.body.dataset.currentView!=='rules'||
                    document.getElementById('rule-title')?.textContent!=='Part 2 — Additional Rules')&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const title=document.getElementById('rule-title')?.textContent||'';
                document.querySelector('[data-lesson-tab="flashcards"]')?.click();
                const cardCounter=document.getElementById('rule-card-counter')?.textContent||'';
                document.querySelector('[data-lesson-tab="quiz"]')?.click();
                return {view:document.body.dataset.currentView,title,cardCounter,
                    quizQuestions:document.querySelectorAll('#rule-quiz-form .quiz-question').length,
                    errors:(window.__qaErrors||[]).slice()};
            })()""",
            timeout=15,
        )
        self.assertEqual(result["view"], "rules")
        self.assertEqual(result["title"], "Part 2 — Additional Rules")
        self.assertEqual(result["cardCounter"], "Card 1 of 28")
        self.assertEqual(result["quizQuestions"], 17)
        self.assertEqual(result["errors"], [])

    def test_joining_sentences_course_keeps_each_source_part_scoped(self) -> None:
        result = self.browser.js(
            """(async()=>{
                const {createContentRegistry}=await import('/src/data/contentRegistry.js?u6='+Date.now());
                const registry=createContentRegistry();
                const [catalog,lesson]=await Promise.all([
                    registry.loadRulesCatalog(),registry.loadRuleLesson('joining-sentences')
                ]);
                const expected=['part-1','part-2','part-3','part-4','part-5','part-6'];
                const node=catalog.taxonomy.flatMap(group=>group.children||[])
                    .find(child=>child.id==='joining-sentences');
                const valid=new Set(expected);
                const scoped=[...(lesson?.flashcards||[]),...(lesson?.quiz||[]),...(lesson?.examples||[])];
                return {
                    found:Boolean(lesson&&node),
                    partIds:(lesson?.curriculumParts||[]).map(part=>part.id),
                    taxonomyPartIds:(node?.curriculumNodes||[]).map(part=>part.id),
                    unscoped:scoped.filter(item=>!valid.has(item.curriculumPartId)).map(item=>item.id),
                    cardsByPart:expected.map(id=>lesson.flashcards.filter(card=>card.curriculumPartId===id).length),
                    quizByPart:expected.map(id=>lesson.quiz.filter(question=>question.curriculumPartId===id).length),
                    exampleByPart:expected.map(id=>lesson.examples.filter(example=>example.curriculumPartId===id).length),
                    source:lesson?.sourceReferences?.[0]||''
                };
            })()""",
            timeout=30,
        )
        self.assertTrue(result["found"])
        self.assertEqual(result["partIds"], [f"part-{n}" for n in range(1, 7)])
        self.assertEqual(result["taxonomyPartIds"], result["partIds"])
        self.assertEqual(result["unscoped"], [])
        self.assertEqual(result["cardsByPart"], [8, 10, 26, 4, 4, 4])
        self.assertEqual(result["quizByPart"], [4, 7, 18, 2, 2, 2])
        self.assertEqual(result["exampleByPart"], [2, 8, 17, 4, 4, 5])
        self.assertIn("pp. 561–600", result["source"])

    def test_joining_sentences_part_route_renders_scoped_study_modes(self) -> None:
        result = self.browser.js(
            """(async()=>{
                location.hash='#rules/joining-sentences~part-3';
                const deadline=Date.now()+5000;
                while((document.body.dataset.currentView!=='rules'||
                    document.getElementById('rule-title')?.textContent!=='Part 3 — Conditional Sentences')&&Date.now()<deadline)
                    await new Promise(resolve=>setTimeout(resolve,25));
                const title=document.getElementById('rule-title')?.textContent||'';
                const explanation=document.getElementById('rule-explanation')?.textContent||'';
                document.querySelector('[data-lesson-tab="flashcards"]')?.click();
                const cardCounter=document.getElementById('rule-card-counter')?.textContent||'';
                const firstCard=document.getElementById('rule-card-question')?.textContent||'';
                document.querySelector('[data-lesson-tab="quiz"]')?.click();
                return {
                    view:document.body.dataset.currentView,
                    title,
                    explainsCondition:explanation.includes('جَوَابُ الشَّرْطِ'),
                    cardCounter,
                    firstCard,
                    quizQuestions:document.querySelectorAll('#rule-quiz-form .quiz-question').length,
                    errors:(window.__qaErrors||[]).slice()
                };
            })()""",
            timeout=15,
        )
        self.assertEqual(result["view"], "rules")
        self.assertEqual(result["title"], "Part 3 — Conditional Sentences")
        self.assertTrue(result["explainsCondition"])
        self.assertEqual(result["cardCounter"], "Card 1 of 26")
        self.assertTrue(result["firstCard"])
        self.assertEqual(result["quizQuestions"], 18)
        self.assertEqual(result["errors"], [])

    def test_tarkib_source_navigator_covers_full_numbered_book_and_appendix(self) -> None:
        prototype_url = f"http://127.0.0.1:{self.site_port}/tarkib-workbook/"
        self.browser.call("Page.navigate", {"url": prototype_url})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("window.__prototypeReady === true"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)
        result = self.browser.js(
            """(async()=>{
                const {workbookItems}=await import('/tarkib-workbook/catalog.js?catalog-qa='+Date.now());
                const {samples}=await import('/tarkib-workbook/samples.js?samples-qa='+Date.now());
                const counts={total:workbookItems.length,
                    questions:workbookItems.filter(item=>item.kind==='question').length,
                    appendix:workbookItems.filter(item=>item.kind==='appendix-selection').length,
                    unnumbered:workbookItems.filter(item=>item.kind==='unnumbered-exercise').length,
                    numberedAnalyses:samples.filter(item=>Number.isInteger(item.number)).length,
                    appendixAnalyses:samples.filter(item=>item.id.startsWith('fstu-nahw-tarkib-2026-appendix-')).length,
                    unnumberedAnalyses:samples.filter(item=>item.id==='fstu-nahw-tarkib-2026-unit6-opening').length,
                    coverage:workbookItems.filter(item=>!samples.some(sample=>sample.id===item.id ||
                        (item.kind==='appendix-selection' && sample.id===item.id))).length,
                    incomplete:samples.filter(item=>!item.sourceText || !item.translation).map(item=>item.id)};
                const existingSiteProgress=localStorage.getItem('arabic-study-center:progress:v3');
                localStorage.setItem('tarkib-qa-sentinel','preserve');
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-unit6-opening"]').click();
                const opening={title:document.getElementById('breadcrumb-question').textContent,
                    source:document.getElementById('question-source').textContent,
                    analysisVisible:!document.querySelector('.analysis-section').hidden};
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-appendix-01"]').click();
                const appendix1={title:document.getElementById('breadcrumb-question').textContent,
                    source:document.getElementById('question-source').textContent,
                    analysisVisible:!document.querySelector('.analysis-section').hidden,
                    sourceLink:document.getElementById('source-open-link').getAttribute('href')};
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-q121"]').click();
                const q121={title:document.getElementById('breadcrumb-question').textContent,
                    page:document.getElementById('source-pdf-frame').getAttribute('src'),
                    pending:!document.getElementById('analysis-pending').hidden,
                    modelsHidden:document.querySelector('.analysis-section').hidden,
                    sourceLink:document.getElementById('source-open-link').getAttribute('href'),
                    draft:document.querySelector('.analysis-section').textContent.includes('teacher review')};
                document.querySelector('[data-mode="practice"]').click();
                q121.practiceWords=document.querySelectorAll('#practice-word-bank .word-choice').length;
                q121.practiceRoles=document.querySelectorAll('#practice-role-options .role-option').length;
                document.getElementById('complete-item').click();
                document.getElementById('bookmark-button').click();
                const practiced=document.getElementById('practice-progress-label').textContent;
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-appendix-35"]').click();
                const appendix={title:document.getElementById('breadcrumb-question').textContent,
                    page:document.getElementById('source-open-link').getAttribute('href'),
                    pending:!document.getElementById('analysis-pending').hidden,
                    source:document.getElementById('question-source').textContent,
                    hasDraftTranslation:document.getElementById('translation-text').textContent.length>0,
                    itemNumber:document.getElementById('question-number-label').textContent};
                document.querySelector('[data-mode="practice"]').click();
                appendix.practiceWords=document.querySelectorAll('#practice-word-bank .word-choice').length;
                appendix.practiceRoles=document.querySelectorAll('#practice-role-options .role-option').length;
                appendix.practiceHeading=document.querySelector('.practice-count').textContent;
                return {counts,opening,appendix1,q121,appendix,practiced,itemsInNavigation:document.querySelectorAll('#workbook-item-navigation [data-question]').length,
                    existingSiteProgress};
            })()"""
        )
        self.assertEqual(result["counts"], {"total": 157, "questions": 121, "appendix": 35, "unnumbered": 1,
                                             "numberedAnalyses": 121, "appendixAnalyses": 35, "unnumberedAnalyses": 1,
                                             "coverage": 0, "incomplete": []})
        self.assertEqual(result["itemsInNavigation"], 157)
        self.assertEqual(result["opening"]["title"], "Opening exercise")
        self.assertIn("الَّذِينَ آمَنُوا", result["opening"]["source"])
        self.assertTrue(result["opening"]["analysisVisible"])
        self.assertEqual(result["appendix1"]["title"], "Appendix 1")
        self.assertIn("الدّين النّصيحة", result["appendix1"]["source"])
        self.assertTrue(result["appendix1"]["analysisVisible"])
        self.assertIn("page=65", result["appendix1"]["sourceLink"])
        self.assertEqual(result["q121"]["title"], "Question 121")
        self.assertIn("page=64", result["q121"]["sourceLink"])
        self.assertFalse(result["q121"]["pending"])
        self.assertFalse(result["q121"]["modelsHidden"])
        self.assertTrue(result["q121"]["draft"])
        self.assertGreater(result["q121"]["practiceWords"], 0)
        self.assertGreater(result["q121"]["practiceRoles"], 0)
        self.assertEqual(result["practiced"], "1 / 157")
        self.assertEqual(result["appendix"]["title"], "Appendix 35")
        self.assertIn("page=70", result["appendix"]["page"])
        self.assertFalse(result["appendix"]["pending"])
        self.assertIn("عِبَادُ الرَّحْمَانِ", result["appendix"]["source"])
        self.assertTrue(result["appendix"]["hasDraftTranslation"])
        self.assertEqual(result["appendix"]["itemNumber"], "35")
        self.assertGreater(result["appendix"]["practiceWords"], 100)
        self.assertGreater(result["appendix"]["practiceRoles"], 30)
        self.assertIn("Appendix 35", result["appendix"]["practiceHeading"])

        self.browser.call("Emulation.setDeviceMetricsOverride", {
            "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True
        })
        mobile = self.browser.js(
            """(()=>{
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-q121"]').click();
                const frame=document.getElementById('source-pdf-frame');
                return {viewport:innerWidth,documentWidth:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),
                    frameWidth:frame.getBoundingClientRect().width,previewVisible:!document.getElementById('source-page-preview').hidden,
                    analysisVisible:!document.querySelector('.analysis-section').hidden};
            })()"""
        )
        self.assertLessEqual(mobile["documentWidth"], mobile["viewport"] + 1)
        self.assertLessEqual(mobile["frameWidth"], mobile["viewport"])
        self.assertFalse(mobile["previewVisible"])
        self.assertTrue(mobile["analysisVisible"])
        self.browser.call("Emulation.clearDeviceMetricsOverride")

        self.browser.call("Page.reload", {})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("window.__prototypeReady === true"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)
        restored = self.browser.js(
            """(()=>{
                const current=document.getElementById('breadcrumb-question').textContent;
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-q121"]').click();
                return {current,practiced:document.getElementById('practice-progress-label').textContent,
                    completed:document.getElementById('complete-item').getAttribute('aria-pressed'),
                    bookmarked:document.getElementById('bookmark-button').getAttribute('aria-pressed'),
                    otherKey:localStorage.getItem('tarkib-qa-sentinel'),
                    siteProgress:localStorage.getItem('arabic-study-center:progress:v3')};
            })()"""
        )
        self.assertEqual(restored["current"], "Question 121")
        self.assertEqual(restored["practiced"], "1 / 157")
        self.assertEqual(restored["completed"], "true")
        self.assertEqual(restored["bookmarked"], "true")
        self.assertEqual(restored["otherKey"], "preserve")
        self.assertEqual(restored["siteProgress"], result["existingSiteProgress"])
        self.browser.call("Page.navigate", {"url": self.site_url + "#home"})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("document.body.dataset.currentView === 'home'"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)

    def test_tarkib_prototype_role_picker_search_assignment_and_mobile_rtl(self) -> None:
        prototype_url = f"http://127.0.0.1:{self.site_port}/tarkib-workbook/"
        self.browser.call("Page.navigate", {"url": prototype_url})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("window.__prototypeReady === true"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)

        desktop = self.browser.js(
            """(()=>{
                document.querySelector('[data-question="fstu-nahw-tarkib-2026-q057"]').click();
                const search=document.getElementById('role-search');
                search.value='مضاف إليه';
                search.dispatchEvent(new Event('input',{bubbles:true}));
                const searched=[...document.querySelectorAll('.role-option')].filter(option=>!option.hidden).length;
                search.value='';
                search.dispatchEvent(new Event('input',{bubbles:true}));
                document.querySelector('[data-role-filter="sentence"]').click();
                const sentenceSlots=[...document.querySelectorAll('.role-option')].filter(option=>!option.hidden).length;
                document.querySelector('[data-role-filter="all"]').click();
                search.value=''; search.dispatchEvent(new Event('input',{bubbles:true}));
                document.querySelector('[data-index="3"]').click();
                document.getElementById('group-words').click();
                document.querySelector('#practice-role-options input[value="مضاف إليه"]').click();
                document.getElementById('assign-role').click();
                document.getElementById('check-practice').click();
                return {
                    title:document.getElementById('breadcrumb-question').textContent,
                    arabicDirection:document.getElementById('question-source').dir,
                    searchMatches:searched,
                    sentenceSlots,
                    assigned:document.querySelector('.student-group small')?.textContent||'',
                    result:document.getElementById('practice-message').textContent,
                    width:document.documentElement.scrollWidth
                };
            })()"""
        )
        self.assertEqual(desktop["title"], "Question 57")
        self.assertEqual(desktop["arabicDirection"], "rtl")
        self.assertGreaterEqual(desktop["searchMatches"], 1)
        self.assertGreaterEqual(desktop["sentenceSlots"], 1)
        self.assertEqual(desktop["assigned"], "مضاف إليه")
        self.assertIn("1 of 1 created group match the prototype answer", desktop["result"])

        self.browser.call("Emulation.setDeviceMetricsOverride", {
            "width": 390, "height": 844, "deviceScaleFactor": 1, "mobile": True
        })
        mobile = self.browser.js("""(()=>{
            const text=document.getElementById('question-source');
            return {width:document.documentElement.scrollWidth,dir:text.dir,
                textWidth:text.clientWidth,textScrollWidth:text.scrollWidth};
        })()""")
        self.assertLessEqual(mobile["width"], 390)
        self.assertEqual(mobile["dir"], "rtl")
        self.assertLessEqual(mobile["textScrollWidth"], mobile["textWidth"] + 1)
        self.browser.call("Emulation.clearDeviceMetricsOverride")
        self.browser.call("Page.navigate", {"url": self.site_url + "#home"})


    def test_tarkib_workbook_is_reachable_from_explore(self) -> None:
        self.browser.call("Page.navigate", {"url": self.site_url + "#home"})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("document.body.dataset.currentView === 'home'"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)

        entry = self.browser.js(
            """(()=>{
                const toggle=document.getElementById('mobile-more-toggle');
                toggle.click();
                const link=document.getElementById('tarkib-workbook-link');
                const visible=!link.hidden && getComputedStyle(link).display!=='none';
                const label=link.textContent.replace(/\\s+/g,' ').trim();
                link.click();
                return {visible,label};
            })()"""
        )
        self.assertTrue(entry["visible"])
        self.assertIn("Interactive Tarkīb", entry["label"])

        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("location.pathname.endsWith('/tarkib-workbook/') && window.__prototypeReady === true"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)
        self.assertTrue(self.browser.js("location.pathname.endsWith('/tarkib-workbook/') && window.__prototypeReady === true"))
        self.browser.call("Page.navigate", {"url": self.site_url + "#home"})
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            try:
                if self.browser.js("document.body.dataset.currentView === 'home'"):
                    break
            except (RuntimeError, AssertionError):
                pass
            time.sleep(0.05)


if __name__ == "__main__":
    unittest.main()
