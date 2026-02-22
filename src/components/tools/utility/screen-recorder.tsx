'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Monitor, Circle, Square, Download, Pause, Play } from 'lucide-react';

export function ScreenRecorder() {
    const [isRecording, setIsRecording] = React.useState(false);
    const [isPaused, setIsPaused] = React.useState(false);
    const [recordedUrl, setRecordedUrl] = React.useState<string | null>(null);
    const [duration, setDuration] = React.useState(0);
    const [recordAudio, setRecordAudio] = React.useState(true);
    const [format, setFormat] = React.useState<'webm' | 'mp4'>('webm');
    const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
    const chunksRef = React.useRef<Blob[]>([]);
    const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

    const startRecording = async () => {
        try {
            const displayStream = await navigator.mediaDevices.getDisplayMedia({
                video: { frameRate: 30 },
                audio: recordAudio,
            });

            let combinedStream = displayStream;

            // If audio is enabled, try to get microphone audio too
            if (recordAudio) {
                try {
                    const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    const tracks = [...displayStream.getTracks(), ...audioStream.getTracks()];
                    combinedStream = new MediaStream(tracks);
                } catch {
                    // Microphone not available, proceed with display audio only
                }
            }

            const mimeType = format === 'webm' ? 'video/webm;codecs=vp9' : 'video/webm';
            const recorder = new MediaRecorder(combinedStream, {
                mimeType: MediaRecorder.isTypeSupported(mimeType) ? mimeType : 'video/webm',
            });

            chunksRef.current = [];

            recorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            recorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);
                setRecordedUrl(url);
                setIsRecording(false);
                setIsPaused(false);
                if (timerRef.current) clearInterval(timerRef.current);

                // Stop all tracks
                combinedStream.getTracks().forEach((track) => track.stop());
            };

            // Handle when user stops sharing
            displayStream.getVideoTracks()[0].onended = () => {
                if (recorder.state !== 'inactive') recorder.stop();
            };

            recorder.start(100);
            mediaRecorderRef.current = recorder;
            setIsRecording(true);
            setRecordedUrl(null);
            setDuration(0);

            timerRef.current = setInterval(() => {
                setDuration((d) => d + 1);
            }, 1000);
        } catch (err) {
            console.error('Screen recording failed:', err);
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
        }
    };

    const pauseRecording = () => {
        if (mediaRecorderRef.current) {
            if (isPaused) {
                mediaRecorderRef.current.resume();
                timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
            } else {
                mediaRecorderRef.current.pause();
                if (timerRef.current) clearInterval(timerRef.current);
            }
            setIsPaused(!isPaused);
        }
    };

    const downloadRecording = () => {
        if (!recordedUrl) return;
        const link = document.createElement('a');
        link.download = `screen-recording-${Date.now()}.webm`;
        link.href = recordedUrl;
        link.click();
    };

    const formatTime = (secs: number) => {
        const h = Math.floor(secs / 3600);
        const m = Math.floor((secs % 3600) / 60);
        const s = secs % 60;
        if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    React.useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        };
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 text-white">
                    <Monitor className="h-5 w-5" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Screen Recorder</h2>
                    <p className="text-sm text-slate-500">Record your screen, tab, or window with audio</p>
                </div>
            </div>

            {/* Settings */}
            {!isRecording && !recordedUrl && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-slate-50 border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={recordAudio}
                                onChange={(e) => setRecordAudio(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-300 text-indigo-600"
                            />
                            <span className="text-sm text-slate-700">Record audio (mic + system)</span>
                        </label>
                    </div>
                    <div>
                        <Label className="text-xs text-slate-500 mb-1 block">Format</Label>
                        <select
                            value={format}
                            onChange={(e) => setFormat(e.target.value as 'webm' | 'mp4')}
                            className="w-full h-9 rounded-lg border border-slate-200 px-3 text-sm bg-white"
                        >
                            <option value="webm">WebM (recommended)</option>
                            <option value="mp4">WebM (VP9)</option>
                        </select>
                    </div>
                </div>
            )}

            {/* Recording State */}
            <div className="flex flex-col items-center py-12">
                {isRecording ? (
                    <>
                        <div className="relative mb-6">
                            <div className="w-24 h-24 rounded-full bg-red-100 flex items-center justify-center">
                                <div className={`w-8 h-8 rounded-full bg-red-500 ${isPaused ? '' : 'animate-pulse'}`} />
                            </div>
                            {!isPaused && (
                                <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping opacity-30" />
                            )}
                        </div>
                        <p className="text-4xl font-bold text-slate-900 tabular-nums mb-2">{formatTime(duration)}</p>
                        <p className="text-sm text-slate-500 mb-8">{isPaused ? 'Paused' : 'Recording...'}</p>
                        <div className="flex gap-3">
                            <Button variant="outline" onClick={pauseRecording} className="h-11">
                                {isPaused ? <Play className="h-4 w-4 mr-2" /> : <Pause className="h-4 w-4 mr-2" />}
                                {isPaused ? 'Resume' : 'Pause'}
                            </Button>
                            <Button variant="primary" onClick={stopRecording} className="h-11 bg-red-600 hover:bg-red-700">
                                <Square className="h-4 w-4 mr-2" />
                                Stop Recording
                            </Button>
                        </div>
                    </>
                ) : recordedUrl ? (
                    <>
                        <video
                            src={recordedUrl}
                            controls
                            className="w-full max-w-2xl rounded-xl shadow-lg border border-slate-200 mb-6"
                        />
                        <p className="text-sm text-slate-500 mb-4">Duration: {formatTime(duration)}</p>
                        <div className="flex gap-3">
                            <Button variant="primary" onClick={downloadRecording} className="h-11">
                                <Download className="h-4 w-4 mr-2" />
                                Download Recording
                            </Button>
                            <Button variant="outline" onClick={() => { setRecordedUrl(null); setDuration(0); }} className="h-11">
                                New Recording
                            </Button>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-100 to-rose-100 flex items-center justify-center mb-6">
                            <Circle className="h-16 w-16 text-red-500" />
                        </div>
                        <p className="text-sm text-slate-500 mb-6">Click to start recording your screen</p>
                        <Button variant="primary" onClick={startRecording} className="h-14 px-10 text-base rounded-full bg-red-600 hover:bg-red-700">
                            <Circle className="h-5 w-5 mr-2 fill-current" />
                            Start Recording
                        </Button>
                    </>
                )}
            </div>

            <p className="text-xs text-slate-400 text-center">
                All recording happens locally in your browser. Nothing is uploaded or stored on any server.
            </p>
        </div>
    );
}
