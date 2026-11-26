import React, { useState, useRef } from 'react';
import {
  Search,
  Mic,
  Camera,
  Volume2,
  VolumeX,
  Settings,
  Star,
  Trophy,
  ArrowLeft,
  Sparkles,
  BookOpen,
  Gamepad2,
  HelpCircle,
  Bot,
  CheckCircle2,
  XCircle,
  X,
  RotateCcw,
  Languages,
  Square,
} from 'lucide-react';
import RoboBuddy from './components/RoboBuddy';
import { SUBJECTS, searchSyllabus } from './data/syllabusIndex';
import { COMPUTER_UNITS } from './data/computerData';
import ComputerLabs, { AbbreviationsFlipDeck } from './components/ComputerLabs';
import {
  playGameSound,
  speakText,
  stopSpeaking,
  startVoiceSearch,
} from './utils/soundAndSpeech';
import {
  loadProgress,
  saveProgress,
  DEFAULT_PROGRESS,
  getLevelInfo,
  compressImageFile,
  askChotuUstad,
} from './utils/aiAndStorage';

export default function App() {
  const [progress, setProgress] = useState(() => loadProgress());
  const [activeSubjectId, setActiveSubjectId] = useState(null);
  const [activeChapterId, setActiveChapterId] = useState(null);
  const [chapterTab, setChapterTab] = useState('notes'); // 'notes' | 'lab' | 'quiz' | 'ai'

  // Search & Chotu Ustad AI State
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [micLang, setMicLang] = useState('en-PK');
  const [aiBusy, setAiBusy] = useState(false);
  const [aiAnswer, setAiAnswer] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoBase64, setPhotoBase64] = useState(null);
  const [speechNotice, setSpeechNotice] = useState('');

  // Quick Quiz State
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizResult, setQuizResult] = useState(null);
const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showFlipCards, setShowFlipCards] = useState(false);
  // Settings Modal
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tempKey, setTempKey] = useState(progress.geminiApiKey || '');

  const fileInputRef = useRef(null);
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) || null;
  const activeChapter =
    activeSubject?.chapters.find((c) => c.id === activeChapterId) || null;
const richUnit = activeChapter ? COMPUTER_UNITS[activeChapter.id] || null : null;
  const activeQuizzes = richUnit?.quizzes?.length
    ? richUnit.quizzes
    : activeChapter
    ? [{ ...activeChapter.sampleQuiz, explain: activeChapter.sampleQuiz.explainRoman }]
    : [];
  const currentQuiz = activeQuizzes[quizIndex] || activeQuizzes[0];
  const levelInfo = getLevelInfo(progress.xp);
  const searchResults = searchSyllabus(searchQuery);

  const updateProgress = (updater) => {
    setProgress((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      saveProgress(next);
      return next;
    });
  };

  const awardXP = (points, starBonus = 0, chapterIdToMark = null) => {
    updateProgress((prev) => {
      const done = new Set(prev.completedChapters || []);
      if (chapterIdToMark) done.add(chapterIdToMark);
      return {
        ...prev,
        xp: (prev.xp || 0) + points,
        stars: (prev.stars || 0) + starBonus,
        completedChapters: Array.from(done),
      };
    });
  };

  const handleSpeak = (text, lang = 'en', fallbackRoman = '') => {
    playGameSound('pop', progress.soundOn);
    setSpeechNotice('');
    const res = speakText(text, lang, fallbackRoman);
    if (!res.ok && res.noUrduVoice) {
      setSpeechNotice(
        'Device mein Urdu voice pack nahi hai—neeche Asaan Roman Urdu aur Urdu likha hua padh lein!'
      );
    }
  };

  const handleMic = () => {
    if (isListening) return;
    playGameSound('pop', progress.soundOn);
    setIsListening(true);
    setSpeechNotice('');
    startVoiceSearch({
      lang: micLang,
      onResult: (txt) => {
        setSearchQuery(txt);
        playGameSound('star', progress.soundOn);
      },
      onError: (msg) => {
        setSpeechNotice(msg);
        playGameSound('oops', progress.soundOn);
      },
      onEnd: () => setIsListening(false),
    });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const b64 = await compressImageFile(file);
      setPhotoBase64(b64);
      setPhotoPreview(`data:image/jpeg;base64,${b64}`);
      playGameSound('star', progress.soundOn);
    } catch {
      setSpeechNotice('Photo load nahi ho saki—dobara koshish karein.');
    }
  };

  const handleAskAI = async (customPrompt) => {
    const q = (customPrompt || searchQuery).trim();
    if (!q && !photoBase64) {
      setSpeechNotice('Pehle koi sawal likhein, Mic se bolein, ya Book page ki photo chunein!');
      return;
    }
    playGameSound('pop', progress.soundOn);
    setAiBusy(true);
    setAiAnswer(null);
    const res = await askChotuUstad({
      question: q,
      subject: activeSubject?.name || 'Class 6 NBF',
      chapterTitle: activeChapter?.title || '',
      imageBase64: photoBase64,
      apiKey: progress.geminiApiKey,
    });
    setAiBusy(false);
    if (res.ok) {
      playGameSound('win', progress.soundOn);
      awardXP(5, 0);
      setAiAnswer({ ok: true, text: res.text });
    } else {
      playGameSound('oops', progress.soundOn);
      setAiAnswer({ ok: false, text: res.error });
    }
  };

  const openSubject = (subjId) => {
    playGameSound('pop', progress.soundOn);
    stopSpeaking();
    setActiveSubjectId(subjId);
    setActiveChapterId(null);
    setShowFlipCards(false);
    setAiAnswer(null);
  };

  const openChapter = (chId) => {
    playGameSound('pop', progress.soundOn);
    stopSpeaking();
    setActiveChapterId(chId);
    setChapterTab('notes');
    setSelectedOption(null);
    setQuizResult(null);
    setQuizIndex(0);
    setQuizScore(0);
    setAiAnswer(null);
  };

  const handleQuizPick = (idx) => {
    if (!activeChapter || !currentQuiz || quizResult !== null) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuiz.ans;
    setQuizResult(isCorrect);
    if (isCorrect) {
      setQuizScore((s) => s + 1);
      playGameSound('win', progress.soundOn);
      awardXP(10, 1, quizIndex + 1 === activeQuizzes.length ? activeChapter.id : null);
    } else {
      playGameSound('oops', progress.soundOn);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* =========================================================
          TOP 3D GAME HEADER BAR
          ========================================================= */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-600 text-white shadow-lg border-b-4 border-indigo-900">
        <div className="max-w-6xl mx-auto px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            {(activeSubject || activeChapter) && (
              <button
                type="button"
                onClick={() => {
                  playGameSound('pop', progress.soundOn);
                  stopSpeaking();
                  if (activeChapter) setActiveChapterId(null);
                  else setActiveSubjectId(null);
                }}
                className="btn-3d bg-white text-indigo-800 px-3 py-1.5 rounded-xl font-extrabold text-sm flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveSubjectId(null);
                setActiveChapterId(null);
              }}
              className="flex items-center gap-2 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-400 text-indigo-950 font-black flex items-center justify-center text-lg shadow border-b-4 border-amber-600">
                J14
              </div>
              <div>
                <div className="font-cartoon text-lg sm:text-xl font-bold leading-none tracking-wide">
                  JAWAD14
                </div>
                <div className="text-[11px] text-cyan-100 font-bold">
                  Class 6 Hero • NBF Islamabad
                </div>
              </div>
            </button>
          </div>

          {/* XP, Level & Stars HUD */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex flex-col bg-indigo-950/50 px-3 py-1 rounded-xl border border-indigo-400/40 min-w-[165px]">
              <div className="flex justify-between text-[11px] font-extrabold text-yellow-300">
                <span>Lvl {levelInfo.level}: {levelInfo.title}</span>
                <span>{progress.xp} XP</span>
              </div>
              <div className="w-full h-2 bg-indigo-950 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-gradient-to-r from-yellow-300 to-amber-400 transition-all duration-500"
                  style={{ width: `${Math.max(8, levelInfo.pct)}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1 bg-amber-400 text-amber-950 px-3 py-1.5 rounded-xl font-black text-sm border-b-4 border-amber-600">
              <Star className="w-4 h-4 fill-amber-950" />
              <span>{progress.stars}</span>
            </div>

            <button
              type="button"
              onClick={() => updateProgress({ soundOn: !progress.soundOn })}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition"
              title={progress.soundOn ? 'Sound On' : 'Sound Muted'}
            >
              {progress.soundOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-red-200" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setTempKey(progress.geminiApiKey || '');
                setSettingsOpen(true);
              }}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition"
              title="Settings & API Key"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-3 sm:px-5 pt-5 space-y-6">
        {/* =========================================================
            HOME SCREEN: CHOTU USTAD + SMART VOICE/TEXT SEARCH + 3 BIG BLOCKS
            ========================================================= */}
        {!activeSubject && (
          <>
            {/* Welcome & Smart Search Card */}
            <section className="bg-white rounded-3xl p-4 sm:p-6 border-4 border-indigo-200 shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <RoboBuddy
                  mood={aiBusy ? 'thinking' : aiAnswer?.ok ? 'celebrate' : 'happy'}
                  message={
                    <span>
                      Assalam-o-Alaikum <span className="text-indigo-700 font-black">Jawad!</span> 👋 Koi bhi lafz, topic ya sawal{' '}
                      <span className="text-emerald-700">likh kar ya bol kar</span> poocho—main Urdu + Easy English mein samjhaunga!
                    </span>
                  }
                />

                <div className="flex items-center gap-2 self-end md:self-center">
                  <span className="text-xs font-extrabold text-slate-500">Mic Zuban:</span>
                  <button
                    type="button"
                    onClick={() => setMicLang((l) => (l === 'en-PK' ? 'ur-PK' : 'en-PK'))}
                    className="px-3 py-1.5 rounded-xl bg-indigo-50 border-2 border-indigo-200 text-xs font-extrabold text-indigo-800 hover:bg-indigo-100 flex items-center gap-1"
                  >
                    <Languages className="w-3.5 h-3.5" />
                    {micLang === 'en-PK' ? 'English Mic' : '🇵🇰 Urdu Mic'}
                  </button>
                </div>
              </div>

              {/* Search / Voice / Camera Bar */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAskAI();
                    }}
                    placeholder="Yahan likhein... (jaise: Scratch, HCF, Plagiarism, CPU, Noun)"
                    className="w-full pl-11 pr-10 py-3 rounded-2xl border-2 border-indigo-200 focus:border-indigo-500 outline-none font-bold text-slate-700 bg-sky-50/50"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setAiAnswer(null);
                      }}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleMic}
                    className={`btn-3d px-4 py-3 rounded-2xl font-extrabold text-sm flex items-center gap-1.5 text-white ${
                      isListening ? 'bg-rose-500 animate-pulse' : 'bg-cyan-500 hover:bg-cyan-600'
                    }`}
                    title="Bol kar poochein"
                  >
                    <Mic className="w-5 h-5" />
                    {isListening ? 'Sun Raha Hoon...' : 'Bol Kar'}
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-3d px-4 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm flex items-center gap-1.5"
                    title="Kitab ke page ki photo lagayein"
                  >
                    <Camera className="w-5 h-5" />
                    Photo
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => handleAskAI()}
                    disabled={aiBusy}
                    className="btn-3d px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm flex items-center gap-1.5 disabled:opacity-60"
                  >
                    <Bot className="w-5 h-5" />
                    {aiBusy ? 'Soch Raha...' : 'Ustad Se Poocho'}
                  </button>
                </div>
              </div>

              {photoPreview && (
                <div className="flex items-center gap-3 bg-amber-50 border-2 border-amber-200 rounded-2xl p-2.5">
                  <img src={photoPreview} alt="Uploaded textbook page" className="w-16 h-16 object-cover rounded-xl border" />
                  <div className="flex-1 text-xs font-bold text-amber-900">
                    Book page photo ready hai! Ab "Ustad Se Poocho" dabakar asaan Urdu + English mein samjhein.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoPreview(null);
                      setPhotoBase64(null);
                    }}
                    className="p-1.5 rounded-lg bg-white text-rose-600 font-bold text-xs border"
                  >
                    Hataein
                  </button>
                </div>
              )}

              {speechNotice && (
                <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between gap-2">
                  <span>💡 {speechNotice}</span>
                  <button type="button" onClick={() => setSpeechNotice('')} className="font-black">✕</button>
                </div>
              )}

              {/* Offline Instant Search Matches */}
              {searchQuery.trim() && (
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-black uppercase tracking-wider text-indigo-700">
                    🔍 Offline Kitab Se Mila ({searchResults.length}):
                  </div>
                  {searchResults.length === 0 ? (
                    <div className="text-xs font-bold text-slate-500 bg-slate-50 p-3 rounded-xl border">
                      Offline chapters mein exact match nahi mila—upar <b>"Ustad Se Poocho"</b> dabayein, Chotu Ustad turant samjha dega!
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {searchResults.slice(0, 4).map(({ subject, chapter }) => (
                        <button
                          key={chapter.id}
                          type="button"
                          onClick={() => {
                            setActiveSubjectId(subject.id);
                            openChapter(chapter.id);
                          }}
                          className="text-left p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border-2 border-indigo-200 flex items-start gap-3 transition"
                        >
                          <span className="text-2xl">{subject.emoji}</span>
                          <div>
                            <div className="text-xs font-black text-indigo-700">
                              {subject.name} • Unit {chapter.num}
                            </div>
                            <div className="font-extrabold text-sm text-slate-800">{chapter.title}</div>
                            <div className="text-xs font-bold text-slate-600 mt-0.5">{chapter.summaryRoman}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Chotu Ustad AI Response Box */}
              {aiAnswer && (
                <div
                  className={`animate-pop rounded-2xl p-4 border-2 space-y-2 ${
                    aiAnswer.ok ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-black text-sm text-emerald-900 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" /> Chotu Ustad Ka Jawab:
                    </span>
                    {aiAnswer.ok && (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handleSpeak(aiAnswer.text, 'en')}
                          className="px-3 py-1 rounded-xl bg-white border border-emerald-300 text-xs font-extrabold text-emerald-800 flex items-center gap-1"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Sunen (English)
                        </button>
                        <button
                          type="button"
                          onClick={stopSpeaking}
                          className="px-2.5 py-1 rounded-xl bg-white border border-slate-300 text-xs font-extrabold text-slate-700 flex items-center gap-1"
                        >
                          <Square className="w-3 h-3" /> Stop
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-bold text-slate-800 whitespace-pre-line leading-relaxed">
                    {aiAnswer.text}
                  </div>
                </div>
              )}
            </section>

            {/* =========================================================
                3 HUGE 3D CARTOON SUBJECT BLOCKS
                ========================================================= */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-cartoon text-2xl font-bold text-slate-800 flex items-center gap-2">
                  🎮 Apna Subject Chunein (Class 6)
                </h2>
                <span className="text-xs font-extrabold bg-white px-3 py-1 rounded-full border border-indigo-200 text-indigo-700">
                  {progress.completedChapters?.length || 0} / 24 Chapters Done
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                {SUBJECTS.map((subj) => {
                  const doneCount = subj.chapters.filter((c) =>
                    progress.completedChapters?.includes(c.id)
                  ).length;
                  const pct = Math.round((doneCount / subj.chapters.length) * 100);

                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => openSubject(subj.id)}
                      className={`card-3d text-left rounded-3xl p-6 text-white bg-gradient-to-br ${subj.gradient} ${subj.borderBottom} flex flex-col justify-between min-h-[240px] relative overflow-hidden`}
                    >
                      <div className="absolute -right-4 -bottom-4 text-8xl opacity-20 select-none pointer-events-none">
                        {subj.emoji}
                      </div>
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-5xl drop-shadow">{subj.emoji}</span>
                          <span className="bg-white/25 backdrop-blur px-3 py-1 rounded-full text-xs font-black">
                            {subj.chapters.length} Chapters
                          </span>
                        </div>
                        <h3 className="font-cartoon text-2xl sm:text-3xl font-bold mt-4">
                          {subj.name}
                        </h3>
                        <div className="font-urdu text-lg text-yellow-200 font-bold">
                          {subj.urduName}
                        </div>
                        <p className="text-xs font-bold text-white/90 mt-1">{subj.romanTip}</p>
                      </div>

                      <div className="mt-5">
                        <div className="flex justify-between text-xs font-black mb-1">
                          <span>Progress: {doneCount}/{subj.chapters.length}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="w-full h-3 bg-black/25 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-300 rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(5, pct)}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* =========================================================
            SUBJECT VIEW: CHAPTER-WISE GAME TILES
            ========================================================= */}
        {activeSubject && !activeChapter && (
          <section className="space-y-4 animate-pop">
            <div className={`rounded-3xl p-5 text-white bg-gradient-to-r ${activeSubject.gradient} ${activeSubject.borderBottom} flex flex-wrap items-center justify-between gap-4`}>
              <div className="flex items-center gap-4">
                <span className="text-5xl">{activeSubject.emoji}</span>
                <div>
                  <h2 className="font-cartoon text-2xl sm:text-3xl font-bold">{activeSubject.name}</h2>
                  <p className="text-sm font-bold text-white/90">{activeSubject.subtitle}</p>
                </div>
              </div>
              <div className="font-urdu text-xl text-yellow-200 font-bold">{activeSubject.urduName}</div>
            </div>
{activeSubject.id === 'computer' && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playGameSound('pop', progress.soundOn);
                      setShowFlipCards((s) => !s);
                    }}
                    className="btn-3d px-4 py-2.5 rounded-2xl bg-purple-600 text-white font-extrabold text-sm"
                  >
                    🔤 {showFlipCards ? 'Flip-Cards Band Karein' : 'Pages 97–98 Abbreviations & Glossary Flip-Cards'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      openChapter('cs-4');
                      setChapterTab('lab');
                    }}
                    className="btn-3d px-4 py-2.5 rounded-2xl bg-amber-400 text-amber-950 font-extrabold text-sm"
                  >
                    🐱 Direct Scratch Cat Lab Kholein
                  </button>
                </div>
                {showFlipCards && (
                  <AbbreviationsFlipDeck
                    soundOn={progress.soundOn}
                    onSpeak={handleSpeak}
                    onAwardXP={(xp, st) => awardXP(xp, st)}
                  />
                )}
              </div>
            )}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeSubject.chapters.map((ch) => {
                const isDone = progress.completedChapters?.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => openChapter(ch.id)}
                    className="card-3d text-left bg-white rounded-3xl p-5 border-2 border-indigo-100 border-b-8 border-b-indigo-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-black ${activeSubject.badgeBg}`}>
                          Unit {ch.num}
                        </span>
                        {isDone ? (
                          <span className="flex items-center gap-1 text-xs font-black text-amber-600 bg-amber-100 px-2.5 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Done
                          </span>
                        ) : (
                          <span className="text-xs font-bold text-slate-400">Tap to Play →</span>
                        )}
                      </div>
                      <h3 className="font-cartoon text-lg font-bold text-slate-800">{ch.title}</h3>
                      <div className="font-urdu text-base text-indigo-700 font-semibold mt-0.5">
                        {ch.urduTitle}
                      </div>
                      <p className="text-xs font-bold text-slate-500 mt-2 line-clamp-2">
                        {ch.summaryRoman}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* =========================================================
            CHAPTER ARENA: NOTES + URDU SAMAJH + LAB + QUIZ + AI USTAD
            ========================================================= */}
        {activeSubject && activeChapter && (
          <section className="space-y-4 animate-pop">
            <div className={`rounded-3xl p-5 text-white bg-gradient-to-r ${activeSubject.gradient} shadow-lg flex flex-wrap items-center justify-between gap-3`}>
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-yellow-200">
                  {activeSubject.emoji} {activeSubject.name} • Unit {activeChapter.num}
                </div>
                <h2 className="font-cartoon text-2xl sm:text-3xl font-bold">{activeChapter.title}</h2>
                <div className="font-urdu text-lg text-yellow-100">{activeChapter.urduTitle}</div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSpeak(`${activeChapter.title}. ${activeChapter.summaryEn}`, 'en')
                }
                className="btn-3d bg-white text-indigo-800 px-4 py-2.5 rounded-2xl font-extrabold text-sm flex items-center gap-2"
              >
                <Volume2 className="w-5 h-5" /> 🔊 Sunen (English)
              </button>
            </div>

            {speechNotice && (
              <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-between">
                <span>💡 {speechNotice}</span>
                <button type="button" onClick={() => setSpeechNotice('')}>✕</button>
              </div>
            )}

            {/* 4 Big Study Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'notes', label: '📖 Asaan Samajh', color: 'bg-indigo-600' },
                { id: 'lab', label: '🎮 Game / Lab', color: 'bg-cyan-600' },
                { id: 'quiz', label: '🏆 Quick Quiz', color: 'bg-emerald-600' },
                { id: 'ai', label: '🤖 Poocho Ustad', color: 'bg-amber-500' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playGameSound('pop', progress.soundOn);
                    setChapterTab(t.id);
                  }}
                  className={`btn-3d py-3 px-3 rounded-2xl font-extrabold text-sm transition ${
                    chapterTab === t.id
                      ? `${t.color} text-white`
                      : 'bg-white text-slate-700 border-2 border-slate-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* TAB 1: NOTES + URDU SAMAJH + EXAM Q&A */}
            {chapterTab === 'notes' && (
              <div className="space-y-4">
                {richUnit ? (
                  <>
                    {richUnit.topics.map((tp, tIdx) => (
                      <div key={tIdx} className="bg-white rounded-3xl p-5 border-2 border-indigo-100 shadow space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-cartoon text-lg font-bold text-indigo-900">{tp.title}</h3>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleSpeak(`${tp.title}. ${tp.easyEn}`, 'en')}
                              className="px-3 py-1 rounded-xl bg-sky-600 text-white text-xs font-extrabold flex items-center gap-1"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> English Sunen
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSpeak(tp.urdu, 'ur', tp.romanUr)}
                              className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1"
                            >
                              <Volume2 className="w-3.5 h-3.5" /> Urdu
                            </button>
                          </div>
                        </div>

                        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5 text-sm font-bold text-slate-800">
                          {tp.easyEn}
                        </div>
                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-1.5">
                          <div className="text-sm font-bold text-emerald-950">💬 {tp.romanUr}</div>
                          <div className="font-urdu text-base text-emerald-900 bg-white/75 rounded-xl p-2.5 border border-emerald-200">
                            {tp.urdu}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Exam-Ready Short & Long Q&A */}
                    <div className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow space-y-3">
                      <h3 className="font-cartoon text-xl font-bold text-amber-900">
                        📝 Exam-Ready Questions & Answers (School Paper Ke Liye)
                      </h3>
                      {richUnit.qa.map((item, qIdx) => (
                        <div key={qIdx} className="bg-amber-50/70 border border-amber-200 rounded-2xl p-3.5 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div className="font-extrabold text-sm text-slate-900">
                              Q{qIdx + 1}. {item.q}
                            </div>
                            <button
                              type="button"
                              onClick={() => handleSpeak(`${item.q} Answer: ${item.aEn}`, 'en')}
                              className="shrink-0 px-2.5 py-1 rounded-lg bg-amber-500 text-white text-[11px] font-extrabold flex items-center gap-1"
                            >
                              <Volume2 className="w-3 h-3" /> Sunen
                            </button>
                          </div>
                          <div className="text-sm font-bold text-indigo-950">Ans: {item.aEn}</div>
                          <div className="text-xs font-bold text-emerald-800">💬 {item.aRoman}</div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-indigo-100 shadow space-y-4">
                    <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-black text-sm text-sky-900 flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4" /> Easy English Summary
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(activeChapter.summaryEn, 'en')}
                          className="px-3 py-1 rounded-xl bg-sky-600 text-white text-xs font-extrabold flex items-center gap-1"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Read Slowly
                        </button>
                      </div>
                      <p className="font-bold text-slate-800 text-base leading-relaxed">
                        {activeChapter.summaryEn}
                      </p>
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-black text-sm text-emerald-900">
                          💬 Asaan Roman Urdu + اردو میں سمجھیں
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(activeChapter.summaryUrdu, 'ur', activeChapter.summaryRoman)}
                          className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Urdu Sunen
                        </button>
                      </div>
                      <p className="font-bold text-emerald-950 text-base">{activeChapter.summaryRoman}</p>
                      <p className="font-urdu text-lg text-emerald-900 bg-white/70 rounded-xl p-3 border border-emerald-200">
                        {activeChapter.summaryUrdu}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="text-xs font-black text-slate-500">Key Words:</span>
                  {activeChapter.keywords.map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => {
                        setChapterTab('ai');
                        handleAskAI(`Explain "${kw}" in ${activeChapter.title} very simply for Class 6.`);
                      }}
                      className="px-3 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-xs font-extrabold text-indigo-800"
                    >
                      #{kw}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: INTERACTIVE GAMES & LABS */}
            {chapterTab === 'lab' && (
              activeSubject.id === 'computer' ? (
                <ComputerLabs
                  chapterId={activeChapter.id}
                  soundOn={progress.soundOn}
                  onAwardXP={(xp, st) => awardXP(xp, st)}
                  onSpeak={handleSpeak}
                />
              ) : (
                <div className="bg-white rounded-3xl p-6 border-2 border-cyan-200 shadow text-center space-y-4">
                  <Gamepad2 className="w-14 h-14 text-cyan-600 mx-auto animate-float" />
                  <h3 className="font-cartoon text-2xl font-bold text-slate-800">
                    English & Math Interactive Labs — Phase 3 & 4 Mein Aayengi!
                  </h3>
                  <p className="text-sm font-bold text-slate-600 max-w-xl mx-auto">
                    Computer Science ki saari games live ho chuki hain! English aur Math ke Visual Labs agle step mein dalenge.
                  </p>
                </div>
              )
            )}

            {/* TAB 3: MULTI-QUESTION QUIZ */}
            {chapterTab === 'quiz' && currentQuiz && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-emerald-200 shadow space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-black text-sm text-emerald-800 flex items-center gap-1.5">
                    <Trophy className="w-5 h-5 text-amber-500" />
                    Sawal {quizIndex + 1} / {activeQuizzes.length} • Score: {quizScore}
                  </span>
                  <div className="flex gap-2">
                 <button
                   type="button"
                   onClick={() => handleSpeak(currentQuiz.q, 'en')}
                   className="px-3 py-1 rounded-xl bg-sky-100 text-sky-900 text-xs font-extrabold flex items-center gap-1"
                 >
                   <Volume2 className="w-3.5 h-3.5" /> Sawal (English)
                 </button>
                 {currentQuiz.qUr && (
                   <button
                     type="button"
                     onClick={() => handleSpeak(currentQuiz.qUr, 'ur', currentQuiz.explain || currentQuiz.q)}
                     className="px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1"
                   >
                     <Volume2 className="w-3.5 h-3.5" /> 🇵🇰 اردو سوال
                   </button>
                 )}
               </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 border">
                  <div className="font-extrabold text-lg text-slate-800">{currentQuiz.q}</div>
                  {currentQuiz.qUr && (
                    <div className="font-urdu text-base text-indigo-800 mt-1">{currentQuiz.qUr}</div>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {currentQuiz.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRight = idx === currentQuiz.ans;
                    let cls = 'bg-white border-2 border-slate-200 hover:border-indigo-400 text-slate-800';
                    if (quizResult !== null) {
                      if (isRight) cls = 'bg-emerald-500 border-emerald-700 text-white';
                      else if (isPicked) cls = 'bg-rose-500 border-rose-700 text-white';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuizPick(idx)}
                        className={`btn-3d p-4 rounded-2xl text-left font-extrabold text-sm flex items-center justify-between ${cls}`}
                      >
                        <span>{opt}</span>
                        {quizResult !== null && isRight && <CheckCircle2 className="w-5 h-5" />}
                        {quizResult !== null && isPicked && !isRight && <XCircle className="w-5 h-5" />}
                      </button>
                    );
                  })}
                </div>

                {quizResult !== null && (
                  <div
                    className={`animate-pop p-4 rounded-2xl border-2 font-bold text-sm space-y-2 ${
                      quizResult ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="font-black text-base">
                      {quizResult ? '🎉 Shabash Jawad! +10 XP aur 1 Star ⭐ mila!' : '💡 Sahi jawab hara (green) hai!'}
                    </div>
                    <div>{currentQuiz.explain || currentQuiz.explainRoman}</div>
                    <div className="pt-1 flex gap-2">
                      {quizIndex + 1 < activeQuizzes.length ? (
                        <button
                          type="button"
                          onClick={() => {
                            setQuizIndex((i) => i + 1);
                            setSelectedOption(null);
                            setQuizResult(null);
                          }}
                          className="btn-3d px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold"
                        >
                          Agla Sawal →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setQuizIndex(0);
                            setQuizScore(0);
                            setSelectedOption(null);
                            setQuizResult(null);
                          }}
                          className="btn-3d px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold inline-flex items-center gap-1"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Quiz Dobara Khelein (Score: {quizScore}/{activeQuizzes.length})
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: ASK CHOTU USTAD ABOUT THIS CHAPTER */}
            {chapterTab === 'ai' && (
              <div className="bg-white rounded-3xl p-5 sm:p-6 border-2 border-amber-200 shadow space-y-4">
                <RoboBuddy
                  mood={aiBusy ? 'thinking' : 'happy'}
                  message={`Is chapter "${activeChapter.title}" ke baare mein koi bhi sawal poocho Jawad!`}
                />
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Maslan: "${activeChapter.title}" ko Urdu mein misaal de kar samjhao...`}
                    className="flex-1 px-4 py-3 rounded-2xl border-2 border-amber-200 font-bold text-sm outline-none focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      handleAskAI(
                        searchQuery.trim() ||
                          `Explain the main ideas of "${activeChapter.title}" simply for a Class 6 student.`
                      )
                    }
                    disabled={aiBusy}
                    className="btn-3d px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm"
                  >
                    {aiBusy ? 'Soch Raha...' : '🤖 Jawab Lein'}
                  </button>
                </div>

                {aiAnswer && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-sm font-bold text-slate-800 whitespace-pre-line">
                    {aiAnswer.text}
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>

      {/* =========================================================
          SETTINGS MODAL (API KEY + PROGRESS RESET)
          ========================================================= */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 border-4 border-indigo-200 shadow-2xl space-y-4 animate-pop">
            <div className="flex items-center justify-between">
              <h3 className="font-cartoon text-xl font-bold text-indigo-900 flex items-center gap-2">
                <Settings className="w-5 h-5" /> JAWAD14 Settings
              </h3>
              <button type="button" onClick={() => setSettingsOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-700">
                🤖 Gemini API Key (Chotu Ustad AI & Photo Samajh ke liye):
              </label>
              <input
                type="password"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-bold"
              />
              <p className="text-[11px] font-bold text-slate-500">
                Key sirf is device mein save hoti hai. Bina key ke bhi saare Chapters, Offline Search aur Quizzes chalenge!
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Kya XP aur Stars wapas 0 par reset karein?')) {
                    const fresh = { ...DEFAULT_PROGRESS, geminiApiKey: tempKey.trim() };
                    setProgress(fresh);
                    saveProgress(fresh);
                    setSettingsOpen(false);
                  }
                }}
                className="text-xs font-extrabold text-rose-600 hover:underline flex items-center gap-1"
              >
                <HelpCircle className="w-3.5 h-3.5" /> Reset Progress
              </button>

              <button
                type="button"
                onClick={() => {
                  updateProgress({ geminiApiKey: tempKey.trim() });
                  setSettingsOpen(false);
                  playGameSound('win', progress.soundOn);
                }}
                className="btn-3d px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-extrabold text-sm"
              >
                Save Settings ✅
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}