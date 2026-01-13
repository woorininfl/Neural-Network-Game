
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { TRAINING_DATA, TESTING_DATA, INITIAL_WEIGHTS, THRESHOLD } from './constants';
import { Weights, PredictionResult, GameState } from './types';
import NeuronDiagram from './components/NeuronDiagram';
import { getLearningHint } from './services/geminiService';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-900 to-black text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl space-y-8">
        <div className="inline-block px-4 py-1 rounded-full border border-indigo-400 text-indigo-300 text-sm font-semibold tracking-wider mb-2">
          EDUCATIONAL EXPERIENCE
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Neural Network Game<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Human Edition</span>
        </h1>
        <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
          You are the optimization algorithm. Manually adjust weights to classify students. Learn how neural networks "learn" through iterative feedback.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
          <Link to="/play" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-xl hover:scale-105 active:scale-95">
            Start Training Session
          </Link>
          <Link to="/rules" className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700 hover:scale-105 active:scale-95">
            View Game Rules
          </Link>
        </div>
      </div>
    </div>
  );
};

const InstructionsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-12 pb-20">
        <div className="flex justify-between items-center border-b border-slate-800 pb-6">
          <h1 className="text-4xl font-black text-indigo-400">Game Rules & Logic</h1>
          <Link to="/" className="text-slate-400 hover:text-white flex items-center gap-2 font-bold transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back Home
          </Link>
        </div>

        <section className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-4 text-emerald-400 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm">01</span>
              The Objective
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Your goal is to act as the <strong>Optimizer</strong>. You must find the perfect set of weights (multipliers) and a bias (offset) that correctly predicts whether a student will Pass or Fail based on their data.
            </p>
          </div>

          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700">
            <h2 className="text-2xl font-bold mb-4 text-orange-400 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-sm">02</span>
              Inputs (Data)
            </h2>
            <ul className="space-y-3 text-slate-300">
              <li className="flex gap-2">
                <strong className="text-orange-300">CA:</strong> 
                <span>Classes Attended (0-32). Higher attendance usually correlates with success.</span>
              </li>
              <li className="flex gap-2">
                <strong className="text-green-300">HW:</strong> 
                <span>Homework Completed (0-8). High completion is a strong indicator of passing.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-indigo-950/30 p-10 rounded-3xl border border-indigo-500/30 shadow-2xl">
          <h2 className="text-3xl font-black mb-8 text-center text-white">How the Calculation Works</h2>
          <div className="flex flex-col items-center gap-8">
            <div className="bg-slate-900 px-8 py-6 rounded-2xl border border-indigo-500/50 font-mono text-xl md:text-2xl shadow-inner">
              <span className="text-orange-400">(CA × CA_W)</span> + <span className="text-emerald-400">(HW × HW_W)</span> + <span className="text-indigo-400">B</span> = <span className="text-white">n</span>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 w-full">
              <div className="text-center p-4">
                <div className="text-indigo-300 font-bold mb-1">Weights (W)</div>
                <div className="text-sm text-slate-400">Values showing input importance. Limited to changes of ±0.05 per step.</div>
              </div>
              <div className="text-center p-4 border-l border-r border-slate-700">
                <div className="text-indigo-300 font-bold mb-1">Bias (B)</div>
                <div className="text-sm text-slate-400">Adjusts the overall result. Can be positive or negative to fine-tune the decision line.</div>
              </div>
              <div className="text-center p-4">
                <div className="text-indigo-300 font-bold mb-1">Threshold</div>
                <div className="text-sm text-slate-400">If n ≥ 0.5, Student Passes. If n &lt; 0.5, Student Fails.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white border-l-4 border-indigo-500 pl-4">Roles & Responsibilities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-5 bg-slate-800/30 rounded-2xl border border-slate-700">
              <h3 className="font-bold text-indigo-400 mb-2 text-sm uppercase">Game Coordinator</h3>
              <p className="text-xs text-slate-400">Facilitates rounds, announces data samples, and coordinates the flow.</p>
            </div>
            <div className="p-5 bg-slate-800/30 rounded-2xl border border-slate-700">
              <h3 className="font-bold text-orange-400 mb-2 text-sm uppercase">Weight Holders</h3>
              <p className="text-xs text-slate-400">Tracks current weights. Each adjustment is restricted to a maximum of ±0.05.</p>
            </div>
            <div className="p-5 bg-slate-800/30 rounded-2xl border border-slate-700">
              <h3 className="font-bold text-emerald-400 mb-2 text-sm uppercase">Outcome Analyst</h3>
              <p className="text-xs text-slate-400">Applies threshold logic, evaluates accuracy, and suggests adjustments (Trainer role).</p>
            </div>
          </div>
        </section>

        <div className="flex justify-center pt-8">
           <Link to="/play" className="px-12 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl transition-all shadow-xl hover:scale-105 active:scale-95 text-lg">
             I'm Ready to Train
           </Link>
        </div>
      </div>
    </div>
  );
};

const HeaderWithTooltip: React.FC<{ label: string, description: string, className?: string }> = ({ label, description, className }) => {
  return (
    <th className={`relative px-4 py-3 border-b border-slate-100 group cursor-help transition-colors ${className}`}>
      {label}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-slate-800 text-white text-[11px] rounded-lg shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100] font-normal normal-case leading-relaxed text-center border border-slate-700">
        {description}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
      </div>
    </th>
  );
};

const GameBoard: React.FC = () => {
  const [mode, setMode] = useState<'training' | 'testing'>('training');
  const [weights, setWeights] = useState<Weights>(INITIAL_WEIGHTS);
  const [weightInputs, setWeightInputs] = useState({
    ca_w: INITIAL_WEIGHTS.ca_w.toString(),
    hw_w: INITIAL_WEIGHTS.hw_w.toString(),
    bw: INITIAL_WEIGHTS.bw.toString()
  });

  const [unlockedCount, setUnlockedCount] = useState<number>(1);
  const [hint, setHint] = useState<string>("Adjust the weights for Student 1. Once they are correctly classified, you can unlock the next student.");
  const [isHintLoading, setIsHintLoading] = useState(false);
  const [shouldBlink, setShouldBlink] = useState(false);
  
  const idleTimerRef = useRef<number | null>(null);

  const resetIdleTimer = useCallback(() => {
    setShouldBlink(false);
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      setShouldBlink(true);
    }, 5000);
  }, []);

  useEffect(() => {
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
    };
  }, [resetIdleTimer]);

  useEffect(() => {
    const handleGlobalInteraction = () => resetIdleTimer();
    window.addEventListener('mousedown', handleGlobalInteraction);
    window.addEventListener('keydown', handleGlobalInteraction);
    window.addEventListener('mousemove', handleGlobalInteraction);
    return () => {
      window.removeEventListener('mousedown', handleGlobalInteraction);
      window.removeEventListener('keydown', handleGlobalInteraction);
      window.removeEventListener('mousemove', handleGlobalInteraction);
    };
  }, [resetIdleTimer]);

  const trainingResults = useMemo(() => {
    return TRAINING_DATA.map(student => {
      const score = Number((student.ca * weights.ca_w + student.hw * weights.hw_w + weights.bw).toFixed(3));
      const predictedOutcome = score >= THRESHOLD ? 1 : 0;
      return {
        score,
        predictedOutcome,
        isCorrect: predictedOutcome === student.actualOutcome
      };
    });
  }, [weights]);

  const testingResults = useMemo(() => {
    return TESTING_DATA.map(student => {
      const score = Number((student.ca * weights.ca_w + student.hw * weights.hw_w + weights.bw).toFixed(3));
      const predictedOutcome = score >= THRESHOLD ? 1 : 0;
      return {
        score,
        predictedOutcome,
        isCorrect: predictedOutcome === student.actualOutcome
      };
    });
  }, [weights]);

  const visibleStudents = TRAINING_DATA.slice(0, unlockedCount);
  const visibleResults = trainingResults.slice(0, unlockedCount);
  const isSetSolved = useMemo(() => visibleResults.every(r => r.isCorrect), [visibleResults]);

  const trainingAccuracy = useMemo(() => {
    const correctCount = trainingResults.filter(r => r.isCorrect).length;
    return Math.round((correctCount / TRAINING_DATA.length) * 100);
  }, [trainingResults]);

  const testingAccuracy = useMemo(() => {
    const correctCount = testingResults.filter(r => r.isCorrect).length;
    return Math.round((correctCount / TESTING_DATA.length) * 100);
  }, [testingResults]);

  const handleWeightChange = (field: keyof Weights, value: string) => {
    const parsedNum = parseFloat(value);
    const previousValue = weights[field];

    if (!isNaN(parsedNum)) {
      // Restriction: Each move must be between +0.05 and -0.05
      const delta = parsedNum - previousValue;
      let finalNum = parsedNum;

      if (Math.abs(delta) > 0.051) { // Adding a small epsilon for float precision
        finalNum = previousValue + (delta > 0 ? 0.05 : -0.05);
        finalNum = Number(finalNum.toFixed(3));
      }

      setWeights(prev => ({ ...prev, [field]: finalNum }));
      setWeightInputs(prev => ({ ...prev, [field]: finalNum.toString() }));
    } else {
      // Handle empty or minus sign only
      setWeightInputs(prev => ({ ...prev, [field]: value }));
    }
    resetIdleTimer();
  };

  const handleNextStudent = () => {
    if (unlockedCount < TRAINING_DATA.length) {
      setUnlockedCount(prev => prev + 1);
    }
    resetIdleTimer();
  };

  const fetchHint = async () => {
    setIsHintLoading(true);
    resetIdleTimer();
    const contextData = mode === 'training' ? visibleStudents : TESTING_DATA;
    const currentAcc = mode === 'training' 
      ? Math.round((visibleResults.filter(r => r.isCorrect).length / visibleStudents.length) * 100)
      : testingAccuracy;
    const newHint = await getLearningHint(contextData, weights, currentAcc);
    setHint(newHint || "Try adjusting the bias to shift all predictions simultaneously.");
    setIsHintLoading(false);
  };

  const trainingProgress = (unlockedCount / TRAINING_DATA.length) * 100;
  const testingProgress = mode === 'testing' ? 100 : 0;

  return (
    <div className="min-h-screen bg-slate-100 pb-20">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-black text-indigo-600 tracking-tighter">NN:HUMAN</Link>
            <div className="h-10 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className={`flex flex-col transition-all duration-300 ${mode === 'training' ? 'scale-105' : 'opacity-50 grayscale'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${mode === 'training' ? 'bg-indigo-600 animate-pulse' : 'bg-slate-400'}`}></div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${mode === 'training' ? 'text-indigo-600' : 'text-slate-500'}`}>1. Training Stage</span>
                </div>
                <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${trainingProgress}%` }}></div>
                </div>
              </div>
              <div className="flex items-center text-slate-300">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="9 5l7 7-7 7" /></svg>
              </div>
              <div className={`flex flex-col transition-all duration-300 ${mode === 'testing' ? 'scale-105' : 'opacity-50 grayscale'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${mode === 'testing' ? 'bg-emerald-600 animate-pulse' : 'bg-slate-400'}`}></div>
                  <span className={`text-[10px] font-black uppercase tracking-widest ${mode === 'testing' ? 'text-emerald-600' : 'text-slate-500'}`}>2. Testing Stage</span>
                </div>
                <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${testingProgress}%` }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Accuracy</span>
                <span className={`text-3xl font-black transition-colors ${mode === 'training' ? 'text-indigo-600' : 'text-emerald-600'}`}>
                  {mode === 'training' ? trainingAccuracy : testingAccuracy}%
                </span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-8">
        {mode === 'training' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
            <div className="lg:col-span-8 space-y-6">
              {/* Hint section */}
              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">💡</span>
                  <span className="font-bold text-amber-800 text-sm">Hint for Training</span>
                </div>
                <p className="text-amber-700 text-sm italic leading-relaxed">{isHintLoading ? "AI Assistant working" : hint}</p>
                <button 
                  onClick={fetchHint} 
                  className={`mt-3 text-xs font-black text-amber-900 border-b border-amber-900 border-dashed hover:border-solid transition-all uppercase tracking-widest ${shouldBlink ? 'animate-pulse scale-110 text-amber-600 font-extrabold' : ''}`}
                >
                  Consult AI Assistant
                </button>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex flex-col">
                    <h2 className="font-bold text-slate-700">Student Dataset Training</h2>
                    <span className="text-xs text-slate-400">Target Threshold: {THRESHOLD}. The network predicts "FAIL" (F) when the total calculation is equal to or less than {THRESHOLD}.</span>
                  </div>
                  {trainingAccuracy === 100 && unlockedCount === TRAINING_DATA.length && (
                    <button 
                      onClick={() => setMode('testing')}
                      className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 active:translate-y-0 animate-bounce"
                    >
                      Enter Testing Phase →
                    </button>
                  )}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold tracking-wider">
                        <th className="px-4 py-3 border-b border-slate-100">Student</th>
                        <HeaderWithTooltip label="CA" description="Classes Attended: Total number of classes a student was present for (max 32). This is a raw data input." />
                        <HeaderWithTooltip label="CA_W" description="Attendance Weight: Multiplier for Attendance. Restriction: Max move is ±0.05 per step. (Can be negative)" className="bg-orange-50 text-orange-600" />
                        <HeaderWithTooltip label="HW" description="Homework Completion: Total assignments handed in by the student (max 8). This is a raw data input." />
                        <HeaderWithTooltip label="HW_W" description="Homework Weight: Multiplier for Homework. Restriction: Max move is ±0.05 per step. (Can be negative)" className="bg-green-50 text-green-600" />
                        <HeaderWithTooltip label="BW" description="Bias Weight: A constant offset added to the weighted sum. Restriction: Max move is ±0.05 per step. (Can be negative)" className="bg-blue-50 text-blue-600" />
                        <HeaderWithTooltip label="Score" description="Predicted Score (n): The final calculated value using the formula: (CA * CA_W) + (HW * HW_W) + BW." className="font-bold bg-slate-100 text-slate-700" />
                        <HeaderWithTooltip label="Pred" description="Predicted Outcome: Pass (P) if Score ≥ 0.5. Otherwise Fail (F)." />
                        <HeaderWithTooltip label="Actual" description="Historical ground truth: The real result of whether this student actually passed or failed." />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visibleStudents.map((student, idx) => {
                        const res = visibleResults[idx];
                        const isFail = res.predictedOutcome === 0;
                        return (
                          <tr key={student.id} className="animate-in fade-in slide-in-from-top-1 duration-300 group">
                            <td className="px-4 py-4 font-bold text-slate-700">{student.name}</td>
                            <td className="px-4 py-4 text-slate-500">{student.ca}</td>
                            {idx === 0 && (
                              <td className="px-4 py-4 bg-orange-50/30" rowSpan={visibleStudents.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-24 border-2 border-orange-200 rounded-lg p-2 font-bold text-orange-700 focus:border-orange-500 outline-none transition-all" value={weightInputs.ca_w} onChange={(e) => handleWeightChange('ca_w', e.target.value)} />
                                  <span className="text-[8px] text-orange-400 font-black uppercase">Max Step 0.05</span>
                                </div>
                              </td>
                            )}
                            <td className="px-4 py-4 text-slate-500">{student.hw}</td>
                            {idx === 0 && (
                              <td className="px-4 py-4 bg-green-50/30" rowSpan={visibleStudents.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-24 border-2 border-green-200 rounded-lg p-2 font-bold text-green-700 focus:border-green-500 outline-none transition-all" value={weightInputs.hw_w} onChange={(e) => handleWeightChange('hw_w', e.target.value)} />
                                  <span className="text-[8px] text-green-400 font-black uppercase">Max Step 0.05</span>
                                </div>
                              </td>
                            )}
                            {idx === 0 && (
                              <td className="px-4 py-4 bg-blue-50/30" rowSpan={visibleStudents.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-24 border-2 border-blue-200 rounded-lg p-2 font-bold text-blue-700 focus:border-blue-500 outline-none transition-all" value={weightInputs.bw} onChange={(e) => handleWeightChange('bw', e.target.value)} />
                                  <span className="text-[8px] text-blue-400 font-black uppercase">Max Step 0.05</span>
                                </div>
                              </td>
                            )}
                            <td className={`px-4 py-4 font-black ${isFail ? 'text-red-500 bg-red-50/10' : 'text-indigo-600 bg-indigo-50/10'}`}>
                              {res.score}
                            </td>
                            <td className="px-4 py-4">
                              <div className="relative inline-block group/cell">
                                <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] shadow-sm cursor-help ${res.predictedOutcome === 1 ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                                    {res.predictedOutcome === 1 ? 'P' : 'F'}
                                </span>
                                {isFail && (
                                  <div className="absolute left-1/2 -translate-x-1/2 -top-10 bg-slate-800 text-white text-[9px] px-3 py-1.5 rounded-lg opacity-0 group-hover/cell:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[120] shadow-xl border border-slate-700">
                                    Predicted F because Score ({res.score}) &lt; {THRESHOLD}
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center gap-2">
                                <span className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-[10px] ${student.actualOutcome === 1 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                    {student.actualOutcome === 1 ? 'P' : 'F'}
                                </span>
                                <span className={`ml-1 text-lg font-bold ${res.isCorrect ? 'text-emerald-500' : 'text-red-500'}`}>{res.isCorrect ? '✓' : '✗'}</span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="p-4 bg-indigo-50/50 border-t border-slate-100 flex justify-between items-center">
                   <div className="text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
                     Once they are correctly classified, you can unlock the next student.
                   </div>
                   {isSetSolved && unlockedCount < TRAINING_DATA.length && (
                     <button onClick={handleNextStudent} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all hover:-translate-y-0.5 active:translate-y-0">Unlock Next Student</button>
                   )}
                </div>
              </div>
            </div>
            <div className="lg:col-span-4">
              <NeuronDiagram weights={weights} />
              <div className="mt-6 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-700 text-xs mb-3 uppercase tracking-widest">Current Logic</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Weight Importance:</span>
                    <span className="font-bold text-indigo-600">{weights.ca_w > weights.hw_w ? 'Attendance' : weights.ca_w < weights.hw_w ? 'Homework' : 'Equal'}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Bias Offset:</span>
                    <span className="font-bold text-blue-600">{weights.bw > 0 ? 'Leniency +' : weights.bw < 0 ? 'Strictness -' : 'Neutral'}</span>
                  </div>
                  <div className="h-px bg-slate-100 my-2"></div>
                  <div className="text-[10px] text-slate-400 italic">
                    Weight moves are restricted to ±0.05 per step to simulate gradual learning.
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-white rounded-lg shadow-xl border border-slate-300 overflow-hidden">
               <div className="bg-indigo-700 text-white py-4 px-6 font-black text-center border-b border-indigo-800 shadow-inner tracking-widest uppercase">
                 Neural Network Game "Testing" Board
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full border-collapse text-xs">
                   <thead>
                     <tr className="bg-slate-200 text-slate-700 font-bold border-b border-slate-300">
                       <th className="px-4 py-4 border-r border-slate-300 w-16 text-center bg-slate-100 uppercase text-[10px] tracking-tighter">Eval</th>
                       <th className="px-2 py-3 border-r border-slate-300 text-center">Round</th>
                       <HeaderWithTooltip label="CA" description="Classes Attended: Total classes present. (Input)" className="border-r border-slate-300 text-center" />
                       <HeaderWithTooltip label="CA_W" description="Attendance Weight: Multiplier for Attendance inputs. Max move: ±0.05. (Can be negative)" className="border-r border-slate-300 text-center bg-yellow-100 font-black" />
                       <HeaderWithTooltip label="HW" description="Homework Completion: Total assignments. (Input)" className="border-r border-slate-300 text-center" />
                       <HeaderWithTooltip label="HW_W" description="Homework Weight: Multiplier for Homework inputs. Max move: ±0.05. (Can be negative)" className="border-r border-slate-300 text-center bg-yellow-100 font-black" />
                       <HeaderWithTooltip label="BW" description="Bias Weight: A constant value added. Max move: ±0.05. (Can be negative)" className="border-r border-slate-300 text-center bg-yellow-100 font-black" />
                       <th className="px-6 py-3 border-r border-slate-300 text-center bg-slate-100 font-black uppercase text-[10px]">Equation</th>
                       <HeaderWithTooltip label="Score" description="Predicted Score (n): (CA * CA_W) + (HW * HW_W) + BW." className="border-r border-slate-300 text-center bg-slate-100 font-black" />
                       <HeaderWithTooltip label="Pred" description="Predicted Outcome: PASS if Score ≥ 0.5, else FAIL." className="border-r border-slate-300 text-center bg-slate-100 font-black" />
                       <HeaderWithTooltip label="Actual" description="True historical result: Comparison ground truth." className="border-r border-slate-300 text-center bg-slate-100 font-black" />
                       <th className="px-6 py-3 text-center bg-yellow-300 border-l border-slate-300 font-black uppercase text-[10px]">Correct? (Y/N)</th>
                     </tr>
                   </thead>
                   <tbody>
                     {TESTING_DATA.map((student, idx) => {
                       const res = testingResults[idx];
                       const isFail = res.predictedOutcome === 0;
                       return (
                         <tr key={student.id} className="border-b border-slate-300 hover:bg-slate-50 transition-colors group">
                           {idx === 0 && <td rowSpan={TESTING_DATA.length} className="border-r border-slate-300 bg-slate-100"></td>}
                           <td className="px-2 py-4 border-r border-slate-300 text-center font-bold text-slate-400">{idx + 1}</td>
                           <td className="px-4 py-4 border-r border-slate-300 text-center bg-white font-bold">{student.ca}</td>
                           {idx === 0 && (
                              <td className="px-4 py-4 border-r border-slate-300 bg-yellow-50 align-middle" rowSpan={TESTING_DATA.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-20 text-center bg-transparent font-black text-amber-900 border-2 border-dashed border-amber-200 rounded p-1 focus:border-amber-400 outline-none" value={weightInputs.ca_w} onChange={(e) => handleWeightChange('ca_w', e.target.value)} />
                                  <span className="text-[7px] text-amber-500 font-black uppercase">Max Δ 0.05</span>
                                </div>
                              </td>
                           )}
                           <td className="px-4 py-4 border-r border-slate-300 text-center bg-white font-bold">{student.hw}</td>
                           {idx === 0 && (
                              <td className="px-4 py-4 border-r border-slate-300 bg-yellow-50 align-middle" rowSpan={TESTING_DATA.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-20 text-center bg-transparent font-black text-amber-900 border-2 border-dashed border-amber-200 rounded p-1 focus:border-amber-400 outline-none" value={weightInputs.hw_w} onChange={(e) => handleWeightChange('hw_w', e.target.value)} />
                                  <span className="text-[7px] text-amber-500 font-black uppercase">Max Δ 0.05</span>
                                </div>
                              </td>
                           )}
                           {idx === 0 && (
                              <td className="px-4 py-4 border-r border-slate-300 bg-yellow-50 align-middle" rowSpan={TESTING_DATA.length}>
                                <div className="flex flex-col gap-1 items-center">
                                  <input type="number" step="0.01" className="w-20 text-center bg-transparent font-black text-amber-900 border-2 border-dashed border-amber-200 rounded p-1 focus:border-amber-400 outline-none" value={weightInputs.bw} onChange={(e) => handleWeightChange('bw', e.target.value)} />
                                  <span className="text-[7px] text-amber-500 font-black uppercase">Max Δ 0.05</span>
                                </div>
                              </td>
                           )}
                           <td className="px-6 py-4 border-r border-slate-300 text-center bg-slate-50 font-mono text-[10px] text-slate-400">
                             ({student.ca} × {weights.ca_w}) + ({student.hw} × {weights.hw_w}) + {weights.bw}
                           </td>
                           <td className={`px-4 py-4 border-r border-slate-300 text-center bg-slate-50 font-black text-sm ${isFail ? 'text-red-500' : 'text-indigo-700'}`}>
                             {res.score}
                           </td>
                           <td className="px-4 py-4 border-r border-slate-300 text-center bg-slate-50">
                             <div className="relative inline-block group/cell">
                               <span className={`px-2 py-1 rounded-md font-bold text-[10px] cursor-help ${res.predictedOutcome === 1 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                 {res.predictedOutcome === 1 ? 'PASS' : 'FAIL'}
                               </span>
                               {isFail && (
                                <div className="absolute left-1/2 -translate-x-1/2 -top-10 bg-slate-800 text-white text-[8px] px-2 py-1.5 rounded-lg opacity-0 group-hover/cell:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[120] shadow-xl">
                                  Score {res.score} &lt; {THRESHOLD}
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800"></div>
                                </div>
                               )}
                             </div>
                           </td>
                           <td className="px-4 py-4 border-r border-slate-300 text-center bg-slate-50">
                             <span className={`px-2 py-1 rounded-md font-bold text-[10px] ${student.actualOutcome === 1 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                               {student.actualOutcome === 1 ? 'PASS' : 'FAIL'}
                             </span>
                           </td>
                           <td className={`px-6 py-4 text-center border-l border-slate-300 font-black text-lg ${res.isCorrect ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
                              {res.isCorrect ? 'Y' : 'N'}
                           </td>
                         </tr>
                       );
                     })}
                   </tbody>
                   <tfoot>
                     <tr className="bg-slate-100 border-t border-slate-300">
                        <td colSpan={10} className="px-4 py-6 text-right border-r border-slate-300 uppercase tracking-widest font-black text-[10px] text-slate-400">Total Samples: {TESTING_DATA.length}</td>
                        <td className="px-4 py-6 text-right border-r border-slate-300 font-black text-slate-600 uppercase text-[10px]">Testing Accuracy:</td>
                        <td className="px-6 py-6 text-center bg-yellow-300 font-black text-2xl border-l border-slate-300">{testingAccuracy}%</td>
                     </tr>
                   </tfoot>
                 </table>
               </div>
            </div>
            <div className="flex justify-between items-center px-2">
              <button onClick={() => setMode('training')} className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 font-bold rounded-xl text-slate-700 transition-all shadow-sm">← Back to Training</button>
              <div className="flex gap-4">
                <button 
                  onClick={fetchHint} 
                  className={`px-6 py-3 bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-bold rounded-xl transition-all shadow-sm ${shouldBlink ? 'animate-pulse scale-110 border-indigo-500 text-indigo-800 font-black' : ''}`}
                >
                  Request Evaluation Hint (AI)
                </button>
              </div>
            </div>
            {testingAccuracy === 100 && (
              <div className="p-10 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-[2rem] text-center shadow-2xl shadow-emerald-200 animate-in fade-in slide-in-from-bottom-10 duration-700">
                 <div className="text-5xl mb-4">✨</div>
                 <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Perfect Optimization!</h2>
                 <p className="text-emerald-50 mb-8 max-w-xl mx-auto">Your model generalized flawlessly. This demonstrates that your training process discovered weights that represent the true underlying logic of the student data.</p>
                 <button onClick={() => { setWeights(INITIAL_WEIGHTS); setWeightInputs({ ca_w: INITIAL_WEIGHTS.ca_w.toString(), hw_w: INITIAL_WEIGHTS.hw_w.toString(), bw: INITIAL_WEIGHTS.bw.toString() }); setUnlockedCount(1); setMode('training'); }} className="px-10 py-4 bg-white text-emerald-700 font-black rounded-2xl hover:scale-105 transition-transform shadow-xl">New Training Run</button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/rules" element={<InstructionsPage />} />
        <Route path="/play" element={<GameBoard />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
