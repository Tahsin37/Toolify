'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Timer, Play, Pause, RotateCcw, Coffee, BrainCircuit, Settings2 } from 'lucide-react';

type Mode = 'work' | 'shortBreak' | 'longBreak';

export function PomodoroTimer() {
    const [workMin, setWorkMin] = React.useState(25);
    const [shortBreakMin, setShortBreakMin] = React.useState(5);
    const [longBreakMin, setLongBreakMin] = React.useState(15);
    const [longBreakInterval, setLongBreakInterval] = React.useState(4);
    const [mode, setMode] = React.useState<Mode>('work');
    const [secondsLeft, setSecondsLeft] = React.useState(25 * 60);
    const [isRunning, setIsRunning] = React.useState(false);
    const [sessionsCompleted, setSessionsCompleted] = React.useState(0);
    const [showSettings, setShowSettings] = React.useState(false);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);

    const modeConfig = {
        work: { label: 'Focus Time', color: 'from-rose-500 to-orange-500', icon: BrainCircuit, minutes: workMin },
        shortBreak: { label: 'Short Break', color: 'from-emerald-500 to-teal-500', icon: Coffee, minutes: shortBreakMin },
        longBreak: { label: 'Long Break', color: 'from-blue-500 to-indigo-500', icon: Coffee, minutes: longBreakMin },
    };

    const switchMode = (newMode: Mode) => {
        setMode(newMode);
        setSecondsLeft(modeConfig[newMode].minutes * 60);
        setIsRunning(false);
    };

    React.useEffect(() => {
        if (!isRunning) return;
        const interval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    // Timer done
                    try {
                        const ctx = new AudioContext();
                        const osc = ctx.createOscillator();
                        const gain = ctx.createGain();
                        osc.connect(gain);
                        gain.connect(ctx.destination);
                        osc.frequency.value = 800;
                        gain.gain.value = 0.3;
                        osc.start();
                        setTimeout(() => { osc.stop(); ctx.close(); }, 500);
                    } catch { }

                    if (mode === 'work') {
                        const newSessions = sessionsCompleted + 1;
                        setSessionsCompleted(newSessions);
                        if (newSessions % longBreakInterval === 0) {
                            switchMode('longBreak');
                        } else {
                            switchMode('shortBreak');
                        }
                    } else {
                        switchMode('work');
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [isRunning, mode, sessionsCompleted, longBreakInterval]);

    // Update timer when settings change while not running
    React.useEffect(() => {
        if (!isRunning) {
            setSecondsLeft(modeConfig[mode].minutes * 60);
        }
    }, [workMin, shortBreakMin, longBreakMin]);

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    const totalSeconds = modeConfig[mode].minutes * 60;
    const progress = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;
    const cfg = modeConfig[mode];
    const IconComp = cfg.icon;

    const circumference = 2 * Math.PI * 140;
    const strokeOffset = circumference - (progress / 100) * circumference;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${cfg.color} text-white`}>
                    <Timer className="h-5 w-5" />
                </div>
                <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-900">Pomodoro Timer</h2>
                    <p className="text-sm text-slate-500">Stay focused with work/break intervals</p>
                </div>
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                    <Settings2 className="h-5 w-5 text-slate-500" />
                </button>
            </div>

            {/* Mode Tabs */}
            <div className="flex gap-2 bg-slate-100 rounded-xl p-1">
                {(['work', 'shortBreak', 'longBreak'] as Mode[]).map((m) => (
                    <button
                        key={m}
                        onClick={() => switchMode(m)}
                        className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${mode === m
                                ? 'bg-white shadow-sm text-slate-900'
                                : 'text-slate-500 hover:text-slate-700'
                            }`}
                    >
                        {m === 'work' ? 'Focus' : m === 'shortBreak' ? 'Short Break' : 'Long Break'}
                    </button>
                ))}
            </div>

            {/* Timer Display */}
            <div className="flex flex-col items-center py-8">
                <div className="relative w-72 h-72 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 300 300">
                        <circle cx="150" cy="150" r="140" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                        <circle
                            cx="150" cy="150" r="140"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeOffset}
                            className="transition-all duration-1000"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                {mode === 'work' && <><stop offset="0%" stopColor="#f43f5e" /><stop offset="100%" stopColor="#f97316" /></>}
                                {mode === 'shortBreak' && <><stop offset="0%" stopColor="#10b981" /><stop offset="100%" stopColor="#14b8a6" /></>}
                                {mode === 'longBreak' && <><stop offset="0%" stopColor="#3b82f6" /><stop offset="100%" stopColor="#6366f1" /></>}
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="text-center z-10">
                        <div className="text-6xl font-bold text-slate-900 tabular-nums tracking-tight">
                            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                        </div>
                        <div className="flex items-center gap-2 justify-center mt-2 text-sm text-slate-500">
                            <IconComp className="h-4 w-4" />
                            {cfg.label}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mt-6">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => switchMode(mode)}
                        className="h-11 w-11 rounded-full p-0"
                    >
                        <RotateCcw className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="primary"
                        onClick={() => setIsRunning(!isRunning)}
                        className="h-14 px-10 rounded-full text-base"
                    >
                        {isRunning ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
                        {isRunning ? 'Pause' : 'Start'}
                    </Button>
                </div>

                {/* Session counter */}
                <div className="flex items-center gap-2 mt-6">
                    {Array.from({ length: longBreakInterval }).map((_, i) => (
                        <div
                            key={i}
                            className={`w-3 h-3 rounded-full transition-all ${i < (sessionsCompleted % longBreakInterval)
                                    ? 'bg-rose-500 scale-110'
                                    : 'bg-slate-200'
                                }`}
                        />
                    ))}
                    <span className="text-xs text-slate-500 ml-2">{sessionsCompleted} sessions completed</span>
                </div>
            </div>

            {/* Settings */}
            {showSettings && (
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                    <h3 className="font-semibold text-sm text-slate-700">Timer Settings</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div>
                            <Label className="text-xs text-slate-500 mb-1 block">Focus (min)</Label>
                            <input type="number" min={1} max={90} value={workMin} onChange={(e) => setWorkMin(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                        </div>
                        <div>
                            <Label className="text-xs text-slate-500 mb-1 block">Short Break</Label>
                            <input type="number" min={1} max={30} value={shortBreakMin} onChange={(e) => setShortBreakMin(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                        </div>
                        <div>
                            <Label className="text-xs text-slate-500 mb-1 block">Long Break</Label>
                            <input type="number" min={1} max={60} value={longBreakMin} onChange={(e) => setLongBreakMin(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                        </div>
                        <div>
                            <Label className="text-xs text-slate-500 mb-1 block">Long Break After</Label>
                            <input type="number" min={2} max={10} value={longBreakInterval} onChange={(e) => setLongBreakInterval(Number(e.target.value))} className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
