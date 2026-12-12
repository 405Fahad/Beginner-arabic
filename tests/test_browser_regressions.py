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
            raise AssertionError(result["exceptionDetails"].get("text", "JavaScript exception"))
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
                const failures=[];
                const checkCards=(name,cards,questionField)=>{
                    const ids=new Set();
                    for(const card of cards||[]){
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
                    checkCards(lesson.id,lesson.flashcards,'question');
                    const quizIds=new Set();
                    for(const question of lesson.quiz||[]){
                        if(!question.id||quizIds.has(question.id)||!question.prompt)
                            failures.push(lesson.id+': missing or duplicate quiz prompt '+question.id);
                        quizIds.add(question.id);
                        const valid=question.type==='text'
                            ? (Array.isArray(question.acceptedAnswers)&&question.acceptedAnswers.length>0)||Boolean(question.answerText)
                            : Array.isArray(question.choices)&&question.choices.length>0&&
                                (Number.isInteger(question.answer)
                                    ? question.answer>=0&&question.answer<question.choices.length
                                    : question.choices.includes(question.answer));
                        if(!valid)failures.push(lesson.id+': invalid quiz answer mapping '+question.id);
                    }
                }
                return{counts:{vocabulary:vocabulary.cards.length,terminology:terminology.cards.length,
                    terminologyGroups:new Set(terminology.cards.map(card=>card.category)).size,
                    terminologyManifest:manifest.terminology.cardCount,
                    terminologyGroupsManifest:manifest.terminology.groupCount,
                    lessons:lessons.length,flashcards:lessons.reduce((sum,lesson)=>sum+lesson.flashcards.length,0),
                    quizzes:lessons.reduce((sum,lesson)=>sum+lesson.quiz.length,0)},failures};
            })()""",
            timeout=45,
        )
        self.assertEqual(result["failures"], [])
        self.assertEqual(result["counts"]["vocabulary"], 287)
        self.assertEqual(result["counts"]["terminology"], 74)
        self.assertEqual(result["counts"]["terminologyGroups"], 14)
        self.assertEqual(result["counts"]["terminologyManifest"], result["counts"]["terminology"])
        self.assertEqual(result["counts"]["terminologyGroupsManifest"], result["counts"]["terminologyGroups"])
        self.assertEqual(result["counts"]["lessons"], 4)
        self.assertEqual(result["counts"]["flashcards"], 247)
        self.assertEqual(result["counts"]["quizzes"], 76)


if __name__ == "__main__":
    unittest.main()
