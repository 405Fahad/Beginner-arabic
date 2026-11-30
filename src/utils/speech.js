export function canSpeakArabic() {
    return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function speakArabic(text, { lang = 'ar-SA', rate = 0.8 } = {}) {
    if (!text || !canSpeakArabic()) return false;
    try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = rate;
        window.speechSynthesis.speak(utterance);
        return true;
    } catch {
        return false;
    }
}
