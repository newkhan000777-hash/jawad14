import React, { useState } from 'react';
import {
  RotateCcw,
  Play,
  Volume2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trophy,
  FlipHorizontal2,
} from 'lucide-react';
import { ABBREVIATIONS_CARDS } from '../data/computerData';
import { playGameSound } from '../utils/soundAndSpeech';

/* =========================================================
   BONUS: PAGES 97-98 ABBREVIATIONS & GLOSSARY FLIP-CARDS
   ========================================================= */
export function AbbreviationsFlipDeck({ soundOn, onSpeak, onAwardXP }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = ABBREVIATIONS_CARDS[idx];

  return (
    <div className="bg-white rounded-3xl p-5 border-4 border-indigo-200 shadow-lg space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-cartoon text-xl font-bold text-indigo-900">
            🔤 Abbreviations & Glossary Flip-Cards (Pages 97–98)
          </h3>
          <p className="text-xs font-bold text-slate-500">
            Card par click karein taaki woh palat kar Full Form aur Urdu dikhaye!
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-black">
          Card {idx + 1} / {ABBREVIATIONS_CARDS.length}
        </span>
      </div>

      <button
        type="button"
        onClick={() => {
          playGameSound('pop', soundOn);
          if (!flipped) onAwardXP?.(3, 0);
          setFlipped((f) => !f);
        }}
        className={`card-3d w-full min-h-[190px] rounded-3xl p-6 text-center flex flex-col items-center justify-center border-4 transition-all ${
          flipped
            ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-emerald-700'
            : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-indigo-800'
        }`}
      >
        {!flipped ? (
          <>
            <div className="text-xs font-black uppercase tracking-widest text-yellow-200 mb-2 flex items-center gap-1">
              <FlipHorizontal2 className="w-4 h-4" /> Tap to Flip
            </div>
            <div className="font-cartoon text-5xl font-black tracking-wider drop-shadow">
              {card.short}
            </div>
            <div className="text-xs font-bold text-indigo-100 mt-3">
              Iska Full Form kya hai? Click karke check karein!
            </div>
          </>
        ) : (
          <div className="space-y-2 animate-pop">
            <div className="text-sm font-black text-yellow-200">{card.short} stands for:</div>
            <div className="font-cartoon text-2xl sm:text-3xl font-bold">{card.full}</div>
            <div className="font-urdu text-lg text-yellow-100">{card.urdu}</div>
            <div className="text-xs font-bold bg-black/20 rounded-xl px-3 py-1.5 inline-block">
              💡 {card.tip}
            </div>
          </div>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            playGameSound('pop', soundOn);
            setFlipped(false);
            setIdx((i) => (i - 1 + ABBREVIATIONS_CARDS.length) % ABBREVIATIONS_CARDS.length);
          }}
          className="btn-3d px-4 py-2 rounded-xl bg-slate-100 text-slate-800 font-extrabold text-sm"
        >
          ← Pichhla
        </button>

        <div className="flex gap-2">
       <button
         type="button"
         onClick={() => onSpeak?.(`${card.short} stands for ${card.full}. ${card.tip}`, 'en')}
         className="btn-3d px-3 py-2 rounded-xl bg-amber-400 text-amber-950 font-extrabold text-xs flex items-center gap-1"
       >
         <Volume2 className="w-4 h-4" /> English
       </button>
       <button
         type="button"
         onClick={() => onSpeak?.(`${card.short} کا مطلب ہے ${card.urdu}`, 'ur', `${card.short} ka matlab hai ${card.tip}`)}
         className="btn-3d px-3 py-2 rounded-xl bg-emerald-600 text-white font-extrabold text-xs flex items-center gap-1"
       >
         <Volume2 className="w-4 h-4" /> 🇵🇰 اردو
       </button>
     </div>

        <button
          type="button"
          onClick={() => {
            playGameSound('pop', soundOn);
            setFlipped(false);
            setIdx((i) => (i + 1) % ABBREVIATIONS_CARDS.length);
          }}
          className="btn-3d px-4 py-2 rounded-xl bg-indigo-600 text-white font-extrabold text-sm"
        >
          Agla →
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   LAB 1 (cs-1): HARDWARE VS SOFTWARE SORTER GAME
   ========================================================= */
const SORT_ITEMS = [
  { name: 'Keyboard', emoji: '⌨️', type: 'hw' },
  { name: 'Windows 11', emoji: '🪟', type: 'sw' },
  { name: 'POS Machine', emoji: '🧾', type: 'hw' },
  { name: 'MS Paint', emoji: '🎨', type: 'sw' },
  { name: 'CPU Processor', emoji: '🧠', type: 'hw' },
  { name: 'Scratch App', emoji: '🐱', type: 'sw' },
  { name: 'Projector', emoji: '📽️', type: 'hw' },
  { name: 'Android OS', emoji: '📱', type: 'sw' },
];

function HardwareSorterGame({ soundOn, onAwardXP }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);

  const pick = (choice) => {
    if (done) return;
    const cur = SORT_ITEMS[idx];
    const ok = cur.type === choice;
    if (ok) {
      playGameSound('win', soundOn);
      setScore((s) => s + 1);
      setMsg(`✅ Bilkul sahi! ${cur.name} ek ${choice === 'hw' ? 'Hardware' : 'Software'} hai!`);
    } else {
      playGameSound('oops', soundOn);
      setMsg(`💡 Yeh ${cur.type === 'hw' ? 'Hardware (chhoo sakte hain)' : 'Software (program)'} hai!`);
    }
    if (idx + 1 >= SORT_ITEMS.length) {
      setDone(true);
      onAwardXP?.(15, 1);
    } else {
      setTimeout(() => {
        setIdx((i) => i + 1);
        setMsg('');
      }, 950);
    }
  };

  if (done) {
    return (
      <div className="bg-emerald-50 border-4 border-emerald-300 rounded-3xl p-6 text-center space-y-3 animate-pop">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="font-cartoon text-2xl font-bold text-emerald-900">
          Shabash Jawad! Score: {score} / {SORT_ITEMS.length}
        </h3>
        <p className="text-sm font-bold text-emerald-800">+15 XP aur 1 Star ⭐ mila!</p>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setScore(0);
            setMsg('');
            setDone(false);
          }}
          className="btn-3d px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm"
        >
          Dobara Khelein 🔄
        </button>
      </div>
    );
  }

  const item = SORT_ITEMS[idx];
  return (
    <div className="bg-white rounded-3xl p-5 border-2 border-indigo-200 shadow space-y-4 text-center">
      <div className="flex justify-between text-xs font-black text-slate-500">
        <span>🎮 Hardware vs Software Sorter</span>
        <span>Item {idx + 1} / {SORT_ITEMS.length} • Score: {score}</span>
      </div>
      <div className="bg-indigo-50 rounded-3xl p-6 border-2 border-indigo-100">
        <div className="text-6xl mb-2">{item.emoji}</div>
        <div className="font-cartoon text-2xl font-bold text-indigo-950">{item.name}</div>
        <div className="text-xs font-bold text-slate-500 mt-1">
          Yeh Hardware hai (haath laga sakte hain) ya Software (program)?
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => pick('hw')}
          className="btn-3d py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base"
        >
          🖥️ Hardware
        </button>
        <button
          type="button"
          onClick={() => pick('sw')}
          className="btn-3d py-4 rounded-2xl bg-purple-600 text-white font-extrabold text-base"
        >
          💿 Software
        </button>
      </div>
      {msg && <div className="text-sm font-black text-indigo-800 animate-pop">{msg}</div>}
    </div>
  );
}

/* =========================================================
   LAB 2 (cs-2): OS LAYERS + TYPING SPEED MINI-GAME
   ========================================================= */
const TYPE_WORDS = ['windows', 'folder', 'keyboard', 'android', 'printer', 'monitor', 'paint'];

function DigitalSkillsLab({ soundOn, onAwardXP }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [hits, setHits] = useState(0);

  const target = TYPE_WORDS[wordIdx];

  const handleInput = (val) => {
    setTyped(val);
    if (val.trim().toLowerCase() === target) {
      playGameSound('star', soundOn);
      const nextHits = hits + 1;
      setHits(nextHits);
      setTyped('');
      setWordIdx((w) => (w + 1) % TYPE_WORDS.length);
      if (nextHits % 5 === 0) onAwardXP?.(10, 1);
    }
  };

  return (
    <div className="space-y-4">
      {/* Page 22 OS Layers Explorer */}
      <div className="bg-white rounded-3xl p-5 border-2 border-cyan-200 shadow space-y-2">
        <h4 className="font-cartoon text-lg font-bold text-cyan-900">
          🧅 Page 22 Computer Layers (Andar Se Bahar)
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs font-extrabold">
          <div className="p-3 rounded-2xl bg-amber-100 border-2 border-amber-300">1. Hardware<br /><span className="font-normal">CPU, Mouse, Disk</span></div>
          <div className="p-3 rounded-2xl bg-orange-100 border-2 border-orange-300">2. System Software<br /><span className="font-normal">Windows, Drivers</span></div>
          <div className="p-3 rounded-2xl bg-rose-100 border-2 border-rose-300">3. App Software<br /><span className="font-normal">Paint, Games, Word</span></div>
          <div className="p-3 rounded-2xl bg-indigo-100 border-2 border-indigo-300">4. User (Jawad)<br /><span className="font-normal">Aap khud!</span></div>
        </div>
      </div>

      {/* Typing Booster */}
      <div className="bg-white rounded-3xl p-5 border-2 border-indigo-200 shadow text-center space-y-3">
        <div className="flex justify-between text-xs font-black text-indigo-700">
          <span>⌨️ Chromebook Typing Practice</span>
          <span>Words Typed: {hits} ⭐</span>
        </div>
        <div className="text-3xl font-cartoon font-black tracking-widest text-indigo-900 bg-indigo-50 py-3 rounded-2xl">
          {target}
        </div>
        <input
          type="text"
          value={typed}
          onChange={(e) => handleInput(e.target.value)}
          placeholder="Upar wala lafz yahan type karein..."
          className="w-full max-w-sm mx-auto px-4 py-2.5 rounded-xl border-2 border-indigo-300 text-center font-extrabold text-lg outline-none focus:border-indigo-600"
        />
        <p className="text-xs font-bold text-slate-500">Har 5 sahi lafzon par +10 XP aur 1 Star ⭐ milega!</p>
      </div>
    </div>
  );
}

/* =========================================================
   LAB 3 (cs-3): ALGORITHM STEP ORDER GAME
   ========================================================= */
const ALGO_STEPS = [
  '1. Switch ON the main power button',
  '2. Press the Computer CPU power button',
  '3. Wait for Windows Desktop to load',
  '4. Click on Scratch or MS Paint to start work',
];

function AlgorithmOrderGame({ soundOn, onAwardXP }) {
  const [shuffled, setShuffled] = useState([ALGO_STEPS[2], ALGO_STEPS[0], ALGO_STEPS[3], ALGO_STEPS[1]]);
  const [picked, setPicked] = useState([]);
  const [status, setStatus] = useState('');

  const chooseStep = (step) => {
    if (picked.includes(step)) return;
    const expected = ALGO_STEPS[picked.length];
    if (step === expected) {
      playGameSound('star', soundOn);
      const next = [...picked, step];
      setPicked(next);
      setStatus('✅ Sahi step!');
      if (next.length === ALGO_STEPS.length) {
        playGameSound('win', soundOn);
        setStatus('🎉 Zabardast! Poora Algorithm sahi tarteeb mein lag gaya (+15 XP & ⭐ 1)!');
        onAwardXP?.(15, 1);
      }
    } else {
      playGameSound('oops', soundOn);
      setStatus('❌ Oops! Pehle socho ke computer chalane se pehle kya zaroori hai!');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 border-2 border-indigo-200 shadow space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-cartoon text-lg font-bold text-indigo-900">
          🧩 Algorithm Puzzle: Computer On Karne Ki Sahi Tarteeb Lagayein
        </h3>
        <button
          type="button"
          onClick={() => {
            setPicked([]);
            setStatus('');
            setShuffled([ALGO_STEPS[2], ALGO_STEPS[0], ALGO_STEPS[3], ALGO_STEPS[1]]);
          }}
          className="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold"
        >
          Reset 🔄
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-2.5">
        {shuffled.map((st, i) => {
          const used = picked.includes(st);
          return (
            <button
              key={i}
              type="button"
              onClick={() => chooseStep(st)}
              disabled={used}
              className={`btn-3d p-3.5 rounded-2xl text-left text-xs font-extrabold ${
                used ? 'bg-emerald-500 text-white opacity-80' : 'bg-indigo-50 text-indigo-950 border-2 border-indigo-200'
              }`}
            >
              {st.replace(/^\d\.\s/, '')}
            </button>
          );
        })}
      </div>

      {picked.length > 0 && (
        <div className="bg-emerald-50 rounded-2xl p-3 border border-emerald-200 space-y-1">
          <div className="text-xs font-black text-emerald-800">Aapka Algorithm:</div>
          {picked.map((p, i) => (
            <div key={i} className="text-xs font-bold text-emerald-950">Step {i + 1}: {p.replace(/^\d\.\s/, '')}</div>
          ))}
        </div>
      )}

      {status && <div className="text-sm font-black text-indigo-800">{status}</div>}
    </div>
  );
}

/* =========================================================
   LAB 4 (cs-4): INTERACTIVE SCRATCH CAT MINI-SIMULATOR!
   ========================================================= */
function ScratchSimulatorLab({ soundOn, onAwardXP }) {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [angle, setAngle] = useState(0);
  const [sayText, setSayText] = useState('');
  const [script, setScript] = useState(['move', 'turn', 'say']);
  const [rewarded, setRewarded] = useState(false);

  const runBlock = (b, curX, curY, curAngle) => {
    if (b === 'move') {
      const rad = (curAngle * Math.PI) / 180;
      return {
        nx: Math.max(-110, Math.min(110, Math.round(curX + Math.cos(rad) * 35))),
        ny: Math.max(-70, Math.min(70, Math.round(curY - Math.sin(rad) * 35))),
        na: curAngle,
        say: null,
      };
    }
    if (b === 'turn') {
      return { nx: curX, ny: curY, na: (curAngle + 45) % 360, say: null };
    }
    if (b === 'say') {
      return { nx: curX, ny: curY, na: curAngle, say: 'Meow! Assalam-o-Alaikum!' };
    }
    return { nx: curX, ny: curY, na: curAngle, say: null };
  };

  const handleGreenFlag = () => {
    playGameSound('win', soundOn);
    let cx = x;
    let cy = y;
    let ca = angle;
    let msg = '';
    script.forEach((b) => {
      const r = runBlock(b, cx, cy, ca);
      cx = r.nx;
      cy = r.ny;
      ca = r.na;
      if (r.say) msg = r.say;
    });
    setX(cx);
    setY(cy);
    setAngle(ca);
    if (msg) setSayText(msg);
    if (!rewarded) {
      setRewarded(true);
      onAwardXP?.(15, 1);
    }
  };

  const resetStage = () => {
    playGameSound('pop', soundOn);
    setX(0);
    setY(0);
    setAngle(0);
    setSayText('');
  };

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-amber-300 shadow-lg space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-cartoon text-xl font-bold text-indigo-900">
            🐱 Scratch Mini-Simulator (Unit 4 Live Lab!)
          </h3>
          <p className="text-xs font-bold text-slate-500">
            Blocks jodein aur 🚩 Green Flag dabakar Billi (Sprite) ko Stage par chalayein!
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleGreenFlag}
            className="btn-3d px-4 py-2 rounded-xl bg-emerald-500 text-white font-black text-xs flex items-center gap-1"
          >
            <Play className="w-4 h-4 fill-white" /> 🚩 Green Flag Chalayein
          </button>
          <button
            type="button"
            onClick={resetStage}
            className="btn-3d px-3 py-2 rounded-xl bg-slate-200 text-slate-800 font-black text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset (0,0)
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Left: Block Palette & Script Stack */}
        <div className="space-y-3 bg-slate-50 p-3.5 rounded-2xl border">
          <div className="text-xs font-black text-slate-600">1. Blocks Palette (Tap to Add):</div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                playGameSound('pop', soundOn);
                setScript((s) => [...s.slice(-5), 'move']);
              }}
              className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-extrabold shadow"
            >
              + Move 35 steps
            </button>
            <button
              type="button"
              onClick={() => {
                playGameSound('pop', soundOn);
                setScript((s) => [...s.slice(-5), 'turn']);
              }}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold shadow"
            >
              + Turn ↻ 45°
            </button>
            <button
              type="button"
              onClick={() => {
                playGameSound('pop', soundOn);
                setScript((s) => [...s.slice(-5), 'say']);
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-extrabold shadow"
            >
              + Say "Meow!"
            </button>
          </div>

          <div className="text-xs font-black text-slate-600 pt-1">2. Aapki Script (Sequence):</div>
          <div className="space-y-1.5">
            <div className="px-3 py-1.5 rounded-xl bg-amber-400 text-amber-950 text-xs font-black">
              🚩 When Green Flag Clicked
            </div>
            {script.map((b, i) => (
              <div
                key={i}
                className={`px-3 py-1.5 rounded-xl text-white text-xs font-extrabold flex justify-between items-center ${
                  b === 'move' ? 'bg-blue-500' : b === 'turn' ? 'bg-indigo-500' : 'bg-purple-500'
                }`}
              >
                <span>
                  {b === 'move' ? 'Move 35 steps' : b === 'turn' ? 'Turn ↻ 45 degrees' : 'Say "Meow! Assalam-o-Alaikum!"'}
                </span>
                <button
                  type="button"
                  onClick={() => setScript((s) => s.filter((_, idx) => idx !== i))}
                  className="text-white/80 hover:text-white font-black"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Scratch Stage */}
        <div className="flex flex-col">
          <div className="relative h-56 bg-gradient-to-b from-sky-100 to-emerald-100 rounded-2xl border-4 border-indigo-200 overflow-hidden flex items-center justify-center">
            {/* Crosshair X/Y axes */}
            <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-slate-400/50" />
            <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-slate-400/50" />

            {/* Moving Sprite Cat */}
            <div
              className="transition-all duration-300 flex flex-col items-center"
              style={{
                transform: `translate(${x}px, ${y}px) rotate(${angle}deg)`,
              }}
            >
              {sayText && (
                <div className="mb-1 px-2.5 py-1 bg-white border-2 border-indigo-400 rounded-xl text-[10px] font-black text-indigo-900 shadow whitespace-nowrap">
                  {sayText}
                </div>
              )}
              <div className="text-5xl select-none drop-shadow">🐱</div>
            </div>
          </div>

          <div className="flex justify-between items-center mt-2 px-2 text-xs font-black text-indigo-800">
            <span>Sprite: Scratch Cat</span>
            <span className="bg-indigo-100 px-2.5 py-1 rounded-lg">X: {x} | Y: {-y} | Angle: {angle}°</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   LAB 5 & 6 (cs-5, cs-6): SCENARIO DECISION GAME
   ========================================================= */
const SCENARIOS = {
  'cs-5': [
    { q: 'Ek online game mein ajnabi aap se ghar ka address pooch raha hai.', ok: false, explain: 'Kabhi bhi ajnabi ko ghar ka pata ya password nahi batana chahiye!' },
    { q: 'Aapne internet se paragraph padh kar apne alfaaz mein likha aur website ka naam bhi likha.', ok: true, explain: 'Shabash! Isay Ethical use kehte hain—Plagiarism nahi!' },
    { q: 'Har 20 minute baad computer screen se nazar hata kar aankhon ko aaram dena.', ok: true, explain: 'Bilkul sahi! 20-20-20 rule aankhon ki hifazat karta hai.' },
  ],
  'cs-6': [
    { q: 'Jawad ne dekha ke school ke bachon ko Urdu flash-cards chahiye, usne chhoti website banayi.', ok: true, explain: 'Wah! Logon ki zaroorat samajh kar online solution banana Digital Entrepreneurship hai!' },
    { q: 'Kisi doosre ki website ki tasveerein chura kar bina ijazat apni shop par bechna.', ok: false, explain: 'Yeh galat aur Digital Piracy hai—apna original kaam banana chahiye!' },
    { q: 'Customer ki complaint sun kar apni service aur behtar banana.', ok: true, explain: 'Feedback se seekh kar improve karna kamyab Entrepreneur ki nishani hai!' },
  ],
};

function ScenarioGame({ chapterId, soundOn, onAwardXP }) {
  const list = SCENARIOS[chapterId] || SCENARIOS['cs-5'];
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const item = list[idx];

  const pick = (val) => {
    const right = val === item.ok;
    if (right) {
      playGameSound('win', soundOn);
      onAwardXP?.(10, 1);
    } else {
      playGameSound('oops', soundOn);
    }
    setFeedback({ right, text: item.explain });
  };

  return (
    <div className="bg-white rounded-3xl p-5 border-2 border-indigo-200 shadow space-y-4 text-center">
      <div className="flex justify-between text-xs font-black text-indigo-700">
        <span>🛡️ Faisla Game (Sahi ya Ghalat?)</span>
        <span>Case {idx + 1} / {list.length}</span>
      </div>
      <div className="bg-sky-50 p-5 rounded-2xl border-2 border-sky-200 font-extrabold text-base text-slate-800">
        {item.q}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => pick(true)} className="btn-3d py-3.5 rounded-2xl bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-1">
          <CheckCircle2 className="w-5 h-5" /> Bilkul Sahi 👍
        </button>
        <button type="button" onClick={() => pick(false)} className="btn-3d py-3.5 rounded-2xl bg-rose-500 text-white font-black text-sm flex items-center justify-center gap-1">
          <XCircle className="w-5 h-5" /> Ghalat / Unsafe 👎
        </button>
      </div>
      {feedback && (
        <div className={`p-3 rounded-2xl text-xs font-black animate-pop ${feedback.right ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>
          {feedback.right ? '🎉 Shabash! ' : '💡 Seekhein: '}{feedback.text}
          <div className="mt-2">
            <button
              type="button"
              onClick={() => {
                setFeedback(null);
                setIdx((i) => (i + 1) % list.length);
              }}
              className="px-4 py-1 rounded-xl bg-indigo-600 text-white"
            >
              Agla Case →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================
   MAIN ROUTER FOR COMPUTER CHAPTER LABS
   ========================================================= */
export default function ComputerLabs({ chapterId, soundOn, onAwardXP, onSpeak }) {
  return (
    <div className="space-y-5">
      {chapterId === 'cs-1' && <HardwareSorterGame soundOn={soundOn} onAwardXP={onAwardXP} />}
      {chapterId === 'cs-2' && <DigitalSkillsLab soundOn={soundOn} onAwardXP={onAwardXP} />}
      {chapterId === 'cs-3' && <AlgorithmOrderGame soundOn={soundOn} onAwardXP={onAwardXP} />}
      {chapterId === 'cs-4' && <ScratchSimulatorLab soundOn={soundOn} onAwardXP={onAwardXP} />}
      {(chapterId === 'cs-5' || chapterId === 'cs-6') && (
        <ScenarioGame chapterId={chapterId} soundOn={soundOn} onAwardXP={onAwardXP} />
      )}
      <div className="pt-2">
        <div className="flex items-center gap-1.5 text-xs font-black text-indigo-700 mb-2">
          <Sparkles className="w-4 h-4 text-amber-500" /> Bonus Revision: Glossary & Abbreviations
        </div>
        <AbbreviationsFlipDeck soundOn={soundOn} onAwardXP={onAwardXP} onSpeak={onSpeak} />
      </div>
    </div>
  );
}