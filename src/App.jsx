import React, { useState, useEffect } from 'react';

// ── Quiz Data (Free Fire Themed) ──────────────────────────────────────────────
const QUIZ_DATA = [
  {
    id: 1,
    question: "Which of these is an Assault Rifle (AR) in Free Fire?",
    options: ["MP40", "AWM", "AK47", "M1887"],
    correct: 2,
    points: 100,
  },
  {
    id: 2,
    question: "What is the name of the character who has the ability 'Drop the Beat'?",
    options: ["DJ Alok", "Chrono", "Hayato", "Kelly"],
    correct: 0,
    points: 150,
  },
  {
    id: 3,
    question: "Which map features a location famously known as 'Peak'?",
    options: ["Purgatory", "Bermuda", "Kalahari", "Alpine"],
    correct: 1,
    points: 100,
  },
  {
    id: 4,
    question: "What is the maximum number of players in a standard classic Battle Royale match?",
    options: ["40", "60", "100", "50"],
    correct: 3,
    points: 100,
  },
  {
    id: 5,
    question: "Which pet looks like a robotic dog?",
    options: ["Mechanical Pup", "Shiba", "Kitty", "Falco"],
    correct: 0,
    points: 100,
  },
  {
    id: 6,
    question: "What type of weapon is the AWM?",
    options: ["Submachine Gun", "Sniper Rifle", "Shotgun", "Pistol"],
    correct: 1,
    points: 150,
  },
  {
    id: 7,
    question: "Which color represents the danger zone where bombs drop?",
    options: ["Blue", "Green", "Red", "Yellow"],
    correct: 2,
    points: 100,
  },
  {
    id: 8,
    question: "What item is used to rapidly heal outside the play zone?",
    options: ["Inhaler", "Gloo Wall", "Grenade", "Landmine"],
    correct: 0,
    points: 150,
  },
  {
    id: 9,
    question: "Which character is known for taking reduced damage to the head?",
    options: ["Moco", "Andrew", "Wolfrahh", "Miguel"],
    correct: 2,
    points: 150,
  },
  {
    id: 10,
    question: "What vehicle is amphibious (can drive on land and water)?",
    options: ["Sports Car", "Monster Truck", "Motorbike", "Amphibian"],
    correct: 3,
    points: 200,
  },
];

// ── Ad Placeholder ────────────────────────────────────────────────────────────
function AdBanner({ label = "Advertisement" }) {
  return (
    <div className="ad-placeholder rounded-xl p-3 flex items-center justify-center w-full" style={{ minHeight: 70 }}>
      <span className="text-xs text-slate-500 font-bold tracking-widest uppercase">{label} · 728×90</span>
    </div>
  );
}

// ── Confetti ──────────────────────────────────────────────────────────────────
function Confetti() {
  const colors = ['#ff512f','#f09819','#ffc107','#28a745','#dc3545','#ffca28'];
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    size: 6 + Math.random() * 8,
    shape: Math.random() > 0.5 ? '50%' : '0%',
  }));
  return (
    <>
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece shadow-md"
          style={{
            left: `${p.left}%`,
            top: '-20px',
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: p.shape,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </>
  );
}

// ── AnimatedCounter ───────────────────────────────────────────────────────────
function AnimatedCounter({ target, duration = 1500 }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setValue(target); clearInterval(timer); }
      else setValue(start);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span className="number-counter filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">{value.toLocaleString()}</span>;
}

// ── Landing Page ──────────────────────────────────────────────────────────────
function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-animated flex flex-col items-center justify-center px-4 py-8 w-full">
      <div className="w-full max-w-sm animate-slide-up">
        {/* Ad top */}
        <div className="mb-4">
          <AdBanner label="Advertisement" />
        </div>

        {/* Main card */}
        <div className="bg-[#1A1A24] rounded-3xl card-shadow overflow-hidden">
          {/* Header gradient strip */}
          <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg,#ff512f,#f09819)' }} />

          <div className="px-6 py-8 text-center">
            {/* Trophy/Fire icon */}
            <div className="mx-auto mb-5 w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(255,81,47,0.3)]" style={{ background: 'linear-gradient(135deg,#2c251d,#1f1b14)', border: '1px solid #ffb347' }}>
              🔥
            </div>

            <h1 className="font-poppins text-3xl font-extrabold text-white mb-2 leading-tight uppercase tracking-wide">
              FFF Skin Tool Quiz
            </h1>
            <p className="text-sm text-slate-400 mb-1 font-semibold tracking-wide uppercase">Answer Correctly & Unlock Skins</p>

            {/* Stats row */}
            <div className="flex justify-center gap-4 my-5 bg-[#1F1C2D] rounded-2xl p-3 border border-slate-800">
              {[
                { icon: '❓', label: '10 Questions' },
                { icon: '🔫', label: 'FF Knowledge' },
                { icon: '💎', label: 'Get Diamonds' },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <span className="text-xl filter drop-shadow-md">{s.icon}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase track-widest">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Reward preview */}
            <div className="reward-card rounded-2xl px-4 py-3 mb-6 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
              <p className="text-[10px] text-[#ffb347] font-bold uppercase tracking-widest mb-1.5 opacity-80">Legendary Bundle & Diamonds</p>
              <div className="flex items-center justify-center gap-2">
                <span className="coin-icon text-2xl filter drop-shadow-lg">💎</span>
                <span className="font-poppins text-2xl font-black text-[#ffca28] filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">5,000</span>
                <span className="coin-icon text-2xl filter drop-shadow-lg">💎</span>
              </div>
              <p className="text-xs text-amber-500 mt-2 font-bold opacity-90">Complete all 10 questions to claim!</p>
            </div>

            {/* Start button */}
            <button
              onClick={onStart}
              className="btn-gradient w-full py-4 rounded-2xl text-white font-poppins font-black uppercase text-lg tracking-widest shadow-lg animate-pulse-glow border border-orange-400"
            >
              🚀 Start FFF Quiz
            </button>

            <p className="text-[10px] text-slate-500 mt-4 uppercase tracking-widest font-bold">Free to play · Instantly to your UID</p>
          </div>
        </div>

        {/* Bottom ad */}
        <div className="mt-4">
          <AdBanner label="Sponsored" />
        </div>
      </div>
    </div>
  );
}

// ── Quiz Page ─────────────────────────────────────────────────────────────────
function QuizPage({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [showAd, setShowAd] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [shake, setShake] = useState(false);

  const question = QUIZ_DATA[current];
  const progress = ((current) / QUIZ_DATA.length) * 100;
  const isLast = current === QUIZ_DATA.length - 1;

  function handleSelect(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const isCorrect = idx === question.correct;
    if (isCorrect) {
      setScore(s => s + question.points);
      setCorrectCount(c => c + 1);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  }

  function handleNext() {
    if (isLast) {
      onFinish({ score: score + (selected === question.correct ? 0 : 0), correctCount, total: QUIZ_DATA.length });
      return;
    }
    // Show interstitial ad every 3 questions
    if ((current + 1) % 3 === 0) {
      setShowAd(true);
      setTimeout(() => {
        setShowAd(false);
        advance();
      }, 2500);
    } else {
      advance();
    }
  }

  function advance() {
    setCurrent(c => c + 1);
    setSelected(null);
    setAnswered(false);
    setAnimKey(k => k + 1);
  }

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="min-h-screen bg-animated flex flex-col items-center justify-start px-4 py-6 w-full">
      {showAd && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 animate-fade-in backdrop-blur-sm">
          <div className="bg-[#1A1A24] rounded-3xl p-6 w-full max-w-sm text-center card-shadow border border-slate-700">
            <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-bold">Advertisement</p>
            <AdBanner label="Interstitial Ad · 300×250" />
            <p className="text-sm text-slate-300 mt-5 font-bold uppercase tracking-widest">Loading next round…</p>
            <div className="mt-4 h-1.5 bg-[#1F1C2D] rounded-full overflow-hidden border border-slate-800">
              <div className="h-full progress-bar-fill rounded-full" style={{ width: '100%', animation: 'progressFill 2.5s linear forwards' }} />
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-sm">
        {/* Top ad */}
        <div className="mb-3">
          <AdBanner label="Advertisement" />
        </div>

        {/* Progress section */}
        <div className="bg-[#1A1A24]/90 backdrop-blur rounded-2xl px-4 py-3 mb-3 border border-slate-800">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-300 text-xs font-bold tracking-widest uppercase">
              Question {current + 1} / {QUIZ_DATA.length}
            </span>
            <span className="text-white text-xs font-bold flex items-center gap-1 bg-[#2a2a35] px-2 py-1 rounded-md">
              💎 {score} pts
            </span>
          </div>
          <div className="h-2 bg-[#000] rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full progress-bar-fill rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          {/* Step dots */}
          <div className="flex justify-between mt-2.5 gap-1">
            {QUIZ_DATA.map((_, i) => (
              <div
                key={i}
                className="flex-1 h-1 rounded-full transition-all duration-300"
                style={{
                  background: i < current ? '#ff512f' : i === current ? '#f09819' : '#2A2A35'
                }}
              />
            ))}
          </div>
        </div>

        {/* Question card */}
        <div key={animKey} className="bg-[#1A1A24] rounded-3xl card-shadow overflow-hidden mb-3 animate-bounce-in">
          <div className="h-1.5 w-full" style={{ background: 'linear-gradient(90deg,#ff512f,#f09819)' }} />

          <div className="px-5 pt-6 pb-4">
            {/* Question badge */}
            <div className="inline-flex items-center gap-1.5 bg-[#2A2A35] text-[#ffb347] rounded-full px-3 py-1 text-xs font-bold mb-4 uppercase tracking-widest border border-slate-700">
              <span>🎯</span>
              <span>Question {current + 1}</span>
              {question.points >= 150 && <span className="bg-[#dc3545] text-white rounded-md px-1.5 py-0.5 text-[10px] ml-1 uppercase shadow-md border border-[#ff512f]">Bonus</span>}
            </div>

            <p className="font-poppins text-[17px] font-bold text-white leading-snug mb-6 filter drop-shadow-sm">
              {question.question}
            </p>

            {/* Options */}
            <div className={`flex flex-col gap-3 ${shake ? 'animate-shake' : ''}`}>
              {question.options.map((opt, idx) => {
                let cls = 'option-btn font-poppins font-bold';
                if (answered) {
                  if (idx === question.correct) cls += ' option-correct';
                  else if (idx === selected && idx !== question.correct) cls += ' option-wrong';
                }
                return (
                  <button
                    key={idx}
                    disabled={answered}
                    onClick={() => handleSelect(idx)}
                    className={`${cls} w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-left text-[14px] disabled:cursor-default`}
                  >
                    <span
                      className="w-8 h-8 flex-shrink-0 rounded-xl flex items-center justify-center text-xs font-black shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] border border-slate-600"
                      style={{
                        background: answered && idx === question.correct
                          ? 'linear-gradient(135deg, #28a745, #1e7e34)'
                          : answered && idx === selected && idx !== question.correct
                          ? 'linear-gradient(135deg, #dc3545, #a71d2a)'
                          : '#111',
                        color: answered ? 'white' : '#94a3b8',
                      }}
                    >
                      {answered && idx === question.correct ? '✓' : answered && idx === selected && idx !== question.correct ? '✗' : optionLetters[idx]}
                    </span>
                    <span>{opt}</span>
                    {answered && idx === question.correct && (
                      <span className="ml-auto text-green-500 text-lg filter drop-shadow-md">💎</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {answered && (
              <div className={`mt-5 p-3 rounded-2xl text-sm font-black text-center animate-fade-in border uppercase tracking-widest ${selected === question.correct ? 'bg-[#0f2c16] border-[#28a745] text-[#28a745]' : 'bg-[#2c0f12] border-[#dc3545] text-[#dc3545]'}`}>
                {selected === question.correct
                  ? `🔥 Headshot! +${question.points} pts`
                  : `❌ Eliminated! Answer: ${question.options[question.correct]}`}
              </div>
            )}
          </div>

          {/* Next button */}
          {answered && (
            <div className="px-5 pb-5 mt-1">
              <button
                onClick={handleNext}
                className="btn-gradient w-full py-4 rounded-2xl text-white font-poppins font-black uppercase text-sm tracking-widest animate-bounce-in border border-[#ffb347]"
              >
                {isLast ? '🏆 Calculate My Rank' : 'Next Question ➡️'}
              </button>
            </div>
          )}
        </div>

        {/* Bottom ad */}
        <AdBanner label="Sponsored" />
      </div>
    </div>
  );
}

// ── Result Page ───────────────────────────────────────────────────────────────
function ResultPage({ result, onRestart }) {
  const { score, correctCount, total } = result;
  const percentage = Math.round((correctCount / total) * 100);
  const [claimed, setClaimed] = useState(false);
  const [shared, setShared] = useState(false);
  const [uid, setUid] = useState(''); // Free Fire UID input

  const getGrade = () => {
    if (percentage >= 90) return { emoji: '👑', label: 'Grandmaster', color: 'text-[#ffca28]' };
    if (percentage >= 70) return { emoji: '🛡️', label: 'Heroic', color: 'text-[#ff512f]' };
    if (percentage >= 50) return { emoji: '🔪', label: 'Platinum', color: 'text-[#00c6ff]' };
    return { emoji: '📦', label: 'Bronze', color: 'text-[#64748b]' };
  };

  const grade = getGrade();
  const starCount = Math.round((correctCount / total) * 5);
  const reward = score >= 1000 ? 500 : score >= 700 ? 250 : score >= 400 ? 100 : 50;

  return (
    <div className="min-h-screen bg-animated flex flex-col items-center justify-start px-4 py-8 w-full">
      <Confetti />
      <div className="w-full max-w-sm animate-slide-up">
        {/* Ad top */}
        <div className="mb-4">
          <AdBanner label="Advertisement" />
        </div>

        {/* Result card */}
        <div className="bg-[#1A1A24] rounded-3xl card-shadow overflow-hidden mb-4">
          <div className="h-2 w-full" style={{ background: 'linear-gradient(90deg,#ff512f,#f09819)' }} />

          <div className="px-6 py-8 text-center">
            {/* Grade icon */}
            <div className="text-7xl mb-3 animate-bounce-in filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">{grade.emoji}</div>
            <p className={`font-poppins font-black text-2xl uppercase tracking-widest mb-1 ${grade.color} filter drop-shadow-md`}>{grade.label} Rank</p>
            <p className="text-xs text-slate-500 mb-6 uppercase tracking-widest font-bold">FF Quiz Completed</p>

            {/* Stars */}
            <div className="stars-row mb-5 flex justify-center gap-1.5 text-2xl filter drop-shadow-lg">
              {[1,2,3,4,5].map(s => (
                <span key={s}>{s <= starCount ? '🌟' : '🌑'}</span>
              ))}
            </div>

            {/* Score display */}
            <div className="bg-[#1F1C2D] border border-slate-700/50 rounded-2xl px-4 py-5 mb-5 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Your Total Score</p>
              <AnimatedCounter target={score} duration={1800} />
              <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">points earned</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[
                { label: 'Kills', value: correctCount, icon: '🔥', color: 'bg-[#0f2c16] text-[#28a745] border-[#28a745]/30' },
                { label: 'Misses', value: total - correctCount, icon: '💥', color: 'bg-[#2c0f12] text-[#dc3545] border-[#dc3545]/30' },
                { label: 'Accuracy', value: `${percentage}%`, icon: '🎯', color: 'bg-[#0f2038] text-[#00c6ff] border-[#00c6ff]/30' },
              ].map(s => (
                <div key={s.label} className={`${s.color} border rounded-2xl p-3 text-center shadow-inner`}>
                  <div className="text-lg mb-1">{s.icon}</div>
                  <div className="font-poppins font-extrabold text-base filter drop-shadow-sm">{s.value}</div>
                  <div className="text-[10px] uppercase font-bold tracking-wider opacity-70 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Reward section */}
            <div className="reward-card rounded-2xl px-4 py-5 mb-6 shadow-[0_0_20px_rgba(255,179,71,0.1)]">
              <p className="text-[10px] text-amber-500 font-bold uppercase tracking-widest mb-2 opacity-80">🎁 Your Exclusive Reward</p>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="coin-icon text-4xl filter drop-shadow-lg">💎</span>
                <span className="font-poppins text-4xl font-black text-[#ffca28] filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{reward}x</span>
              </div>
              <p className="text-xs text-amber-500 font-black tracking-wide uppercase mt-2">Legendary Skins + Diamonds</p>
              <p className="text-[9px] text-amber-600/70 mt-1.5 uppercase tracking-widest font-bold">Sent directly to your FF UID</p>
            </div>

            {/* CTA buttons */}
            {!claimed ? (
              <>
                 <input 
                  type="text" 
                  placeholder="Enter Free Fire UID..."
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  className="w-full mb-3 px-4 py-4 rounded-2xl bg-[#1e1e28] border-2 border-slate-700 text-center font-black text-white focus:outline-none focus:border-[#ff512f] transition-colors font-poppins text-[15px] placeholder-slate-500 focus:shadow-[0_0_15px_rgba(255,81,47,0.3)] shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]"
                 />
                <button
                  onClick={() => {
                    if(uid.length < 5) {
                      alert("Please enter a valid FF UID first!");
                      return;
                    }
                    setClaimed(true);
                  }}
                  className="claim-btn w-full py-4 rounded-2xl font-poppins font-black uppercase tracking-widest text-[14px] mb-3 transition-all filter drop-shadow-lg"
                >
                  🚀 Claim Skins & Diamonds
                </button>
              </>
            ) : (
              <div className="bg-[#0f2c16] border-2 border-[#1e7e34] text-[#28a745] rounded-2xl py-5 flex flex-col items-center justify-center mb-4 font-poppins font-bold text-sm animate-bounce-in shadow-[0_0_20px_rgba(40,167,69,0.2)]">
                <span className="text-3xl mb-2 filter drop-shadow-md">💎✅</span>
                <span className="uppercase tracking-wide text-[13px]">Success! Verifying UID...</span>
                <span className="text-[11px] font-medium text-[#28a745]/70 mt-1.5 uppercase tracking-widest">Awaiting transfer to: {uid}</span>
              </div>
            )}

            <button
              onClick={() => setShared(true)}
              className={`share-btn w-full py-3.5 rounded-2xl font-black uppercase text-xs tracking-widest mb-3 transition-all border border-[#128C7E] ${shared ? 'opacity-50 border-transparent bg-[#1e1e28]' : ''}`}
            >
              {shared ? '✓ Copied Link!' : '📤 Share Results'}
            </button>

            <button
              onClick={onRestart}
              className="w-full py-3.5 rounded-2xl font-bold uppercase text-xs tracking-widest text-slate-400 border-2 border-slate-800 bg-[#1e1e28] hover:border-slate-600 hover:text-white transition-all shadow-inner"
            >
              🔄 Play Again
            </button>
          </div>
        </div>

        {/* Bottom ad */}
        <AdBanner label="Advertisement" />
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('landing');
  const [result, setResult] = useState(null);

  function handleStart() { setPage('quiz'); }
  function handleFinish(res) { setResult(res); setPage('result'); }
  function handleRestart() { setResult(null); setPage('landing'); }

  if (page === 'landing') return <LandingPage onStart={handleStart} />;
  if (page === 'quiz') return <QuizPage onFinish={handleFinish} />;
  if (page === 'result') return <ResultPage result={result} onRestart={handleRestart} />;
  return null;
}
