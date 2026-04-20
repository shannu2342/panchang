import { useEffect, useMemo, useRef, useState } from "react";
import PageShell from "./PageShell";
import { useLanguage } from "../hooks/useLanguage";
import { translations } from "../translations";

const MANTRAS = [
  {
    title: "Sankalpa (short)",
    text: "ॐ तत्सत् अद्य मम उपात्त समस्त दुरितक्षयद्वारा श्री परमेश्वर प्रीत्यर्थं शुभकृत्यं करिष्ये।",
  },
  {
    title: "Ganapati",
    text: "ॐ गं गणपतये नमः।",
  },
  {
    title: "Saraswati",
    text: "ॐ ऐं सरस्वत्यै नमः।",
  },
];

function SpeakerIcon({ active = false }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 10V14H8L13 19V5L8 10H4Z"
        fill={active ? "#FFD24A" : "#FFFFFF"}
      />
      <path
        d="M16 9.5C17.3333 10.8333 17.3333 13.1667 16 14.5"
        stroke={active ? "#8FD7FF" : "#FFD24A"}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18.5 7C21 9.5 21 14.5 18.5 17"
        stroke={active ? "#8FD7FF" : "#FFD24A"}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SankalpMantraPage() {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;
  const [activeMantra, setActiveMantra] = useState("");
  const voicesRef = useRef([]);
  const [voicesVersion, setVoicesVersion] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    const synth = window.speechSynthesis;
    const loadVoices = () => {
      voicesRef.current = synth.getVoices();
      setVoicesVersion((v) => v + 1);
    };

    loadVoices();
    synth.addEventListener("voiceschanged", loadVoices);
    return () => {
      synth.cancel();
      synth.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  const bestVoice = useMemo(() => {
    void voicesVersion;
    const voices = voicesRef.current || [];
    return (
      voices.find((v) => /^hi[-_]/i.test(v.lang)) ||
      voices.find((v) => /^en[-_]IN/i.test(v.lang)) ||
      voices[0] ||
      null
    );
  }, [voicesVersion]);

  const stopSpeaking = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setActiveMantra("");
  };

  const speakMantra = (mantra) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    const synth = window.speechSynthesis;

    if (activeMantra === mantra.title && synth.speaking) {
      stopSpeaking();
      return;
    }

    synth.cancel();

    // Small delay improves reliability in some mobile webviews after cancel().
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(mantra.text);
      if (bestVoice) utterance.voice = bestVoice;
      utterance.lang = bestVoice?.lang || "en-IN";
      utterance.rate = 0.78;
      utterance.pitch = 0.82;
      utterance.volume = 1;
      utterance.onstart = () => setActiveMantra(mantra.title);
      utterance.onend = () => setActiveMantra("");
      utterance.onerror = () => setActiveMantra("");
      synth.speak(utterance);
    }, 70);
  };

  return (
    <PageShell title={t.sankalp_mantra || "Sankalp Mantra"} transparent>
      <div className="grid gap-4">
        {MANTRAS.map((m) => (
          <section
            key={m.title}
            className="app-surface rounded-3xl p-5"
            style={{ background: "transparent", backdropFilter: "none", WebkitBackdropFilter: "none" }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="text-sm font-black text-amber-100">{m.title}</div>
              <button
                type="button"
                onClick={() => speakMantra(m)}
                className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full"
                style={{
                  background: activeMantra === m.title ? "rgba(143, 215, 255, 0.16)" : "rgba(245, 198, 66, 0.18)",
                  border: "1.5px solid rgba(245, 198, 66, 0.65)",
                  boxShadow: activeMantra === m.title ? "0 0 12px rgba(143, 215, 255, 0.45)" : "none",
                }}
                aria-label={activeMantra === m.title ? `Stop ${m.title} audio` : `Play ${m.title} audio`}
                title={activeMantra === m.title ? "Stop audio" : "Play audio"}
              >
                <SpeakerIcon active={activeMantra === m.title} />
              </button>
            </div>
            <div className="mt-2 whitespace-pre-wrap text-base text-amber-50">{m.text}</div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
