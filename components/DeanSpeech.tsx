import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Volume2, StopCircle } from 'lucide-react';

interface DeanSpeechProps {
  text: string;
  deanName: string;
}

const DeanSpeech: React.FC<DeanSpeechProps> = ({ text, deanName }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [rate, setRate] = useState(1.0);
  const [voiceType, setVoiceType] = useState<'male' | 'female'>('male');
  const synthRef = useRef<SpeechSynthesis>(window.speechSynthesis);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (isPaused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsPlaying(true);
      return;
    }

    if (synthRef.current.speaking) {
      synthRef.current.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'vi-VN';
    utterance.rate = rate;
    
    // Attempt to select a voice (Browser dependent)
    const voices = synthRef.current.getVoices();
    // Heuristic for selecting male/female if available in Vietnamese, otherwise default
    // Note: Standard Web Speech API doesn't guarantee gender labels easily across browsers.
    // We will pick the first vietnamese voice.
    const viVoices = voices.filter(v => v.lang.includes('vi'));
    if (viVoices.length > 0) {
      // Very rough approximation: try to pick different voices if available
      utterance.voice = voiceType === 'male' ? viVoices[0] : (viVoices[1] || viVoices[0]);
    }

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    utteranceRef.current = utterance;
    synthRef.current.speak(utterance);
    setIsPlaying(true);
  };

  const handlePause = () => {
    if (synthRef.current.speaking && !synthRef.current.paused) {
      synthRef.current.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    synthRef.current.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  return (
    <div className="glass-panel p-6 rounded-xl border border-yellow-500/30">
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Controls Section */}
        <div className="w-full md:w-1/3 space-y-4">
          <h3 className="text-xl font-bold text-yellow-400 flex items-center gap-2">
            <Volume2 /> VOICE STUDIO PRO
          </h3>
          <div className="p-4 bg-slate-900/50 rounded-lg space-y-4">
            
            {/* Voice Type */}
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Giọng Đọc</label>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => setVoiceType('male')}
                  className={`py-2 rounded text-sm font-medium transition-colors ${voiceType === 'male' ? 'bg-blue-600 text-white' : 'bg-slate-700 text-gray-300'}`}
                >
                  Nam (Trầm Ấm)
                </button>
                <button 
                  onClick={() => setVoiceType('female')}
                  className={`py-2 rounded text-sm font-medium transition-colors ${voiceType === 'female' ? 'bg-pink-600 text-white' : 'bg-slate-700 text-gray-300'}`}
                >
                  Nữ (Truyền Cảm)
                </button>
              </div>
            </div>

            {/* Speed */}
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider mb-2 block">Tốc Độ: {rate}x</label>
              <input 
                type="range" 
                min="0.5" 
                max="2.0" 
                step="0.1" 
                value={rate}
                onChange={(e) => setRate(parseFloat(e.target.value))}
                className="w-full accent-yellow-500 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.5x</span>
                <span>1.0x</span>
                <span>2.0x</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 pt-2">
              {!isPlaying && !isPaused ? (
                <button onClick={handlePlay} className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded flex items-center justify-center gap-2">
                  <Play size={16} /> Đọc
                </button>
              ) : isPaused ? (
                <button onClick={handlePlay} className="flex-1 bg-green-600 hover:bg-green-500 text-white py-2 rounded flex items-center justify-center gap-2">
                  <Play size={16} /> Tiếp tục
                </button>
              ) : (
                <button onClick={handlePause} className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-white py-2 rounded flex items-center justify-center gap-2">
                  <Pause size={16} /> Tạm dừng
                </button>
              )}
              
              <button onClick={handleStop} className="p-2 bg-red-600 hover:bg-red-500 text-white rounded">
                <StopCircle size={16} />
              </button>
            </div>

            <button className="w-full border border-gray-600 text-gray-400 hover:text-white hover:border-white py-2 rounded flex items-center justify-center gap-2 text-sm transition-colors">
              <Download size={14} /> Tải MP3 (Simulated)
            </button>
          </div>
        </div>

        {/* Text Display */}
        <div className="w-full md:w-2/3">
           <h4 className="text-lg font-serif italic text-gray-300 mb-4">"Thông điệp từ Hiệu trưởng {deanName}"</h4>
           <div className="bg-slate-800/30 p-6 rounded-lg border-l-2 border-yellow-500 h-full relative">
             <span className="absolute top-4 left-2 text-4xl text-yellow-500/20 font-serif">"</span>
             <p className="text-gray-200 leading-relaxed whitespace-pre-line">
               {text}
             </p>
             <span className="absolute bottom-4 right-4 text-4xl text-yellow-500/20 font-serif">"</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DeanSpeech;
