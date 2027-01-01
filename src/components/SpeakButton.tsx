"use client";

export default function SpeakButton({ text }: { text: string }) {
  function speak() {
    if (!("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={`Escuchar: ${text}`}
      className="shrink-0 w-12 h-12 bg-red-50 hover:bg-red-100 rounded-xl flex items-center justify-center text-2xl transition"
    >
      🔊
    </button>
  );
}
