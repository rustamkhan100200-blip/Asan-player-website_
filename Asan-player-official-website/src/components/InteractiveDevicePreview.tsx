import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  Sun,
  Maximize2,
  Subtitles,
  Music,
  Video,
  Layers,
  SkipForward,
  SkipBack,
  Sliders,
  Radio,
  RotateCcw,
} from 'lucide-react';
import { BRAND_LOGO_BADGE } from '../config/appConfig';

export const InteractiveDevicePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'pip'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(34);
  const [volume, setVolume] = useState(78);
  const [brightness, setBrightness] = useState(64);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [audioTrack, setAudioTrack] = useState('English [DTS-HD 5.1]');

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 98 ? 10 : prev + 0.5));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="relative w-full max-w-[275px] min-[360px]:max-w-[310px] sm:max-w-[355px] lg:max-w-[390px] mx-auto select-none">
      {/* Subtle Warm Gold Cinema Backdrop Glow */}
      <div className="absolute -inset-2 bg-gradient-to-tr from-[#D7A96B]/20 via-[#D7A96B]/8 to-transparent rounded-[44px] blur-2xl opacity-70 pointer-events-none" />

      {/* Screen Mode Selector Tabs */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1 mb-4 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl max-w-full mx-auto shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('video')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'video'
              ? 'bg-[#D7A96B] text-[#1C1A19]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <Video className="w-3.5 h-3.5 shrink-0" />
          <span>4K Video</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('audio')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'audio'
              ? 'bg-[#D7A96B] text-[#1C1A19]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <Music className="w-3.5 h-3.5 shrink-0" />
          <span>Hi-Res Audio</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pip')}
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'pip'
              ? 'bg-[#D7A96B] text-[#1C1A19]'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>PiP Mode</span>
        </button>
      </div>

      {/* Android Device Outer Frame */}
      <div className="relative bg-[#2C2926] rounded-[36px] sm:rounded-[40px] p-2.5 sm:p-3 shadow-2xl border border-[#3E3934]">
        {/* Device camera punch hole */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-[#100E0D] ring-1 ring-[#3E3934] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#D7A96B]/25" />
          </div>
        </div>

        {/* Screen Bezel & Display Viewport */}
        <div className="relative rounded-[28px] sm:rounded-[30px] overflow-hidden bg-[#141211] aspect-[9/17.5] flex flex-col border border-[#1C1A19]">
          {/* Android Status Bar */}
          <div className="w-full px-5 pt-3 pb-2 flex items-center justify-between text-[10px] sm:text-[11px] text-[#B7ACA2] font-mono tabular-nums z-20">
            <span>09:41</span>
            <div className="flex items-center gap-1.5 opacity-85 text-[10px]">
              <span className="font-sans">5G</span>
              <div className="w-4 h-2 border border-[#B7ACA2] rounded-[2px] p-[1px] flex items-center">
                <div className="h-full w-3 bg-[#D7A96B] rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* 1. VIDEO PLAYER VIEW WITH GESTURE HUD */}
          {activeTab === 'video' && (
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#1C1A19] via-[#241E1A] to-[#141211] p-3 sm:p-4">
              {/* Warm Cinema Film Frame Backdrop */}
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-[#141211] via-transparent to-[#141211]/85 z-10" />
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D7A96B]/25 via-[#2C2926]/60 to-[#141211] flex items-center justify-center">
                  <div className="relative w-full h-full opacity-70">
                    <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-[#D7A96B]/20 rounded-full blur-3xl" />
                    <svg className="w-full h-full opacity-25" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d="M0,78 Q28,38 54,68 T100,56 L100,100 L0,100 Z" fill="#3E352D" />
                      <circle cx="74" cy="28" r="11" fill="#D7A96B" opacity="0.35" />
                      <line x1="0" y1="78" x2="100" y2="78" stroke="#D7A96B" strokeWidth="0.35" strokeDasharray="2,2" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Video Top Overlay HUD */}
              <div className="relative z-20 flex items-center justify-between gap-2 text-xs text-[#F3EEE8]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-semibold tracking-tight truncate max-w-[115px] sm:max-w-[145px]">
                    Cinema_Reel_4K.mkv
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#D7A96B] font-mono font-semibold text-[#1C1A19] shrink-0">
                    AV1 · 4K
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowSubtitles(!showSubtitles)}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      showSubtitles
                        ? 'bg-[#D7A96B]/25 border-[#D7A96B] text-[#F3EEE8]'
                        : 'bg-[#1C1A19]/70 border-[#3E3934] text-[#B7ACA2]'
                    }`}
                    title="Toggle Subtitles"
                    aria-label="Toggle Subtitles"
                  >
                    <Subtitles className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAudioTrack(
                        audioTrack.includes('5.1')
                          ? 'Director Commentary [AAC 2.0]'
                          : 'English [DTS-HD 5.1]'
                      )
                    }
                    className="p-1.5 rounded-lg bg-[#1C1A19]/70 border border-[#3E3934] text-[#F3EEE8] hover:border-[#D7A96B]/60 cursor-pointer"
                    title="Switch Audio Track"
                    aria-label="Switch Audio Track"
                  >
                    <Radio className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Gesture Indicators Overlay */}
              <div className="relative z-20 grid grid-cols-2 gap-2 py-5 pointer-events-none">
                <div className="flex items-center gap-1.5 bg-[#1C1A19]/80 backdrop-blur-md border border-[#3E3934] p-1.5 sm:p-2 rounded-xl w-fit">
                  <Sun className="w-3.5 h-3.5 text-[#D7A96B] shrink-0" />
                  <div className="w-9 sm:w-14 h-1 bg-[#2C2926] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D7A96B] transition-all duration-200"
                      style={{ width: `${brightness}%` }}
                    />
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono tabular-nums text-[#F3EEE8]">
                    {brightness}%
                  </span>
                </div>

                <div className="flex items-center gap-1.5 bg-[#1C1A19]/80 backdrop-blur-md border border-[#3E3934] p-1.5 sm:p-2 rounded-xl w-fit justify-self-end">
                  <Volume2 className="w-3.5 h-3.5 text-[#D7A96B] shrink-0" />
                  <div className="w-9 sm:w-14 h-1 bg-[#2C2926] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D7A96B] transition-all duration-200"
                      style={{ width: `${volume}%` }}
                    />
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono tabular-nums text-[#F3EEE8]">
                    {volume}%
                  </span>
                </div>
              </div>

              {/* Subtitle Rendering Area */}
              {showSubtitles && (
                <div className="relative z-20 text-center my-auto px-2">
                  <span className="inline-block px-3 py-1.5 bg-[#1C1A19]/85 backdrop-blur-sm text-[#F3EEE8] font-sans text-[11px] sm:text-xs font-medium tracking-wide rounded border border-[#D7A96B]/30">
                    "Cinema warmth, engineered for every frame."
                  </span>
                </div>
              )}

              {/* Video Bottom HUD: Progress Bar & Controls */}
              <div className="relative z-20 bg-[#1C1A19]/90 backdrop-blur-md border border-[#3E3934] p-2.5 sm:p-3 rounded-2xl space-y-2">
                <div className="space-y-1">
                  <div
                    className="relative w-full h-1.5 bg-[#2C2926] rounded-full cursor-pointer overflow-hidden"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const newProgress = Math.round((clickX / rect.width) * 100);
                      setProgress(Math.max(0, Math.min(100, newProgress)));
                    }}
                  >
                    <div
                      className="h-full bg-[#D7A96B] transition-all duration-150"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[10px] font-mono text-[#B7ACA2] tabular-nums">
                    <span>
                      {Math.floor((progress * 42) / 100)}:
                      {String(Math.floor(((progress * 42 * 60) / 100) % 60)).padStart(2, '0')}
                    </span>
                    <span className="text-[#B7ACA2]/70 text-[8px] sm:text-[9px] truncate max-w-[120px]">{audioTrack}</span>
                    <span>42:18</span>
                  </div>
                </div>

                {/* Main Playback Bar Buttons */}
                <div className="flex items-center justify-between pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setProgress((p) => Math.max(0, p - 5))}
                      className="p-1 text-[#B7ACA2] hover:text-[#F3EEE8] rounded-lg hover:bg-[#2C2926] cursor-pointer"
                      title="Seek -10s"
                      aria-label="Seek back"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#2C2926] text-[#F3EEE8] font-mono">
                      1.0x
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setProgress((p) => Math.max(0, p - 10))}
                      className="text-[#B7ACA2] hover:text-[#F3EEE8] cursor-pointer"
                      title="Previous chapter"
                      aria-label="Previous chapter"
                    >
                      <SkipBack className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-8 h-8 rounded-full bg-[#D7A96B] hover:bg-[#E4B97E] text-[#1C1A19] flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
                      title={isPlaying ? 'Pause' : 'Play'}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 fill-[#1C1A19]" />
                      ) : (
                        <Play className="w-4 h-4 fill-[#1C1A19] translate-x-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setProgress((p) => Math.min(100, p + 10))}
                      className="text-[#B7ACA2] hover:text-[#F3EEE8] cursor-pointer"
                      title="Next chapter"
                      aria-label="Next chapter"
                    >
                      <SkipForward className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setVolume((v) => (v >= 100 ? 50 : v + 10));
                        setBrightness((b) => (b >= 100 ? 40 : b + 10));
                      }}
                      className="text-[10px] text-[#D7A96B] hover:text-[#F3EEE8] border border-[#D7A96B]/40 px-1.5 py-0.5 rounded bg-[#2C2926] cursor-pointer"
                      title="Simulate Swipe Gestures"
                    >
                      Swipe
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('pip')}
                      className="p-1 text-[#B7ACA2] hover:text-[#F3EEE8] rounded-lg hover:bg-[#2C2926] cursor-pointer"
                      title="Pop into Picture-in-Picture"
                      aria-label="Picture in Picture"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. HI-RES AUDIO PLAYER VIEW */}
          {activeTab === 'audio' && (
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#24201E] via-[#1C1A19] to-[#141211] p-3.5 sm:p-4">
              <div className="flex items-center justify-between text-xs text-[#B7ACA2] border-b border-[#3E3934]/70 pb-2">
                <span className="font-semibold text-[#F3EEE8]">Lossless Studio</span>
                <span className="text-[10px] font-mono text-[#D7A96B]">
                  FLAC 24-bit / 96kHz
                </span>
              </div>

              <div className="flex flex-col items-center text-center my-auto space-y-3">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border border-[#D7A96B]/40 bg-[#141211] shadow-lg">
                  <img
                    src={BRAND_LOGO_BADGE}
                    alt="Asan Player Audio Artwork"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#F3EEE8] tracking-tight">
                    Nocturne in Warm Gold
                  </h4>
                  <p className="text-xs text-[#B7ACA2]">Asan Studio Sessions · 2026</p>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-[#B7ACA2]">
                  <Sliders className="w-3 h-3 text-[#D7A96B]" />
                  <span>EQ: Warm Cinema + Clear Dialogue</span>
                </div>
              </div>

              <div className="bg-[#2C2926] border border-[#3E3934] p-3 rounded-2xl space-y-2">
                <div className="space-y-1">
                  <div className="w-full h-1.5 bg-[#1C1A19] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D7A96B] transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-[#B7ACA2] tabular-nums">
                    <span>02:14</span>
                    <span>05:48</span>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setProgress((p) => Math.max(0, p - 10))}
                    className="text-[#B7ACA2] hover:text-[#F3EEE8] cursor-pointer"
                    aria-label="Previous track"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-9 h-9 rounded-full bg-[#D7A96B] hover:bg-[#E4B97E] text-[#1C1A19] flex items-center justify-center cursor-pointer"
                    aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-[#1C1A19]" />
                    ) : (
                      <Play className="w-4 h-4 fill-[#1C1A19] translate-x-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgress((p) => Math.min(100, p + 10))}
                    className="text-[#B7ACA2] hover:text-[#F3EEE8] cursor-pointer"
                    aria-label="Next track"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. PICTURE-IN-PICTURE & BACKGROUND VIEW */}
          {activeTab === 'pip' && (
            <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-[#141211] p-3.5 sm:p-4">
              <div className="relative z-0 space-y-3.5 pt-1">
                <div className="w-full py-2 px-3 bg-[#2C2926]/80 border border-[#3E3934] rounded-full flex items-center gap-2 text-[10px] sm:text-[11px] text-[#B7ACA2]">
                  <span>Search apps, files, media...</span>
                </div>

                <div className="grid grid-cols-4 gap-2.5 text-center">
                  {[
                    { name: 'Camera', shade: 'bg-[#3A322C]' },
                    { name: 'Gallery', shade: 'bg-[#463B32]' },
                    { name: 'Files', shade: 'bg-[#342E29]' },
                    { name: 'Settings', shade: 'bg-[#2C2926]' },
                  ].map((app, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl ${app.shade} border border-[#3E3934]`} />
                      <span className="text-[9px] text-[#B7ACA2]">{app.name}</span>
                    </div>
                  ))}
                </div>

                {/* Asan Player Background Playback System Notification */}
                <div className="bg-[#2C2926] border border-[#D7A96B]/35 rounded-xl p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1.5 text-[#D7A96B] font-semibold">
                      <Play className="w-3 h-3 fill-[#D7A96B]" />
                      <span>Asan Player · Background</span>
                    </div>
                    <span className="text-[#B7ACA2] font-mono tabular-nums">03:42</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#F3EEE8] truncate">
                        Cinema_Documentary_E04.mkv
                      </p>
                      <p className="text-[10px] text-[#B7ACA2]">Audio active · Screen locked</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="p-1.5 rounded-lg bg-[#D7A96B] text-[#1C1A19] shrink-0 cursor-pointer"
                      aria-label={isPlaying ? 'Pause background' : 'Play background'}
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating PiP Window */}
              <div className="relative self-end w-36 sm:w-40 rounded-xl overflow-hidden border-2 border-[#D7A96B] bg-[#1C1A19] p-1 aspect-video z-20">
                <div className="relative w-full h-full rounded-lg bg-[#2C2926] flex items-center justify-center overflow-hidden">
                  <Video className="w-5 h-5 text-[#D7A96B] relative z-10" />
                  <div className="absolute top-1 left-1 bg-[#1C1A19]/85 px-1 py-0.5 rounded text-[8px] font-mono text-[#F3EEE8]">
                    PiP
                  </div>
                  <div className="absolute bottom-1 right-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('video')}
                      className="p-0.5 bg-[#1C1A19]/80 rounded text-[#F3EEE8] hover:text-[#D7A96B] cursor-pointer"
                      title="Return to Fullscreen Player"
                      aria-label="Expand PiP"
                    >
                      <Maximize2 className="w-2.5 h-2.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Android Bottom Navigation Pill */}
          <div className="w-24 h-1 bg-[#3E3934] rounded-full mx-auto my-2" />
        </div>
      </div>
    </div>
  );
};
