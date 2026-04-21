/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Apple, ChevronRight, ChevronLeft, Heart, Zap, Shield, Sun, Leaf, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { FRUITS, FruitInfo, SOUNDS } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const totalPages = FRUITS.length + 2; 

  const playSound = useCallback((url: string) => {
    const audio = new Audio(url);
    audio.volume = 0.4;
    audio.play().catch(err => console.log('Audio play failed:', err));
  }, []);

  const fadeBgMusic = useCallback((targetVolume: number, duration: number = 500) => {
    if (!bgMusicRef.current || isMuted) return;
    const audio = bgMusicRef.current;
    const initialVolume = audio.volume;
    const steps = 10;
    const volumeStep = (targetVolume - initialVolume) / steps;
    const intervalTime = duration / steps;
    
    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const newVolume = initialVolume + (volumeStep * currentStep);
      audio.volume = Math.max(0, Math.min(0.2, newVolume));
      
      if (currentStep >= steps) {
        clearInterval(interval);
        audio.volume = targetVolume;
      }
    }, intervalTime);
  }, [isMuted]);

  const nextMain = useCallback(() => {
    setCurrentPage(prev => {
      if (prev < totalPages - 1) {
        playSound(SOUNDS.PAGE_TURN);
        fadeBgMusic(0, 300);
        setTimeout(() => fadeBgMusic(0.2, 500), 1000);
        return prev + 1;
      }
      return prev;
    });
  }, [totalPages, playSound, fadeBgMusic]);

  const prevMain = useCallback(() => {
    setCurrentPage(prev => {
      if (prev > 0) {
        playSound(SOUNDS.PAGE_TURN);
        fadeBgMusic(0, 300);
        setTimeout(() => fadeBgMusic(0.2, 500), 1000);
        return prev - 1;
      }
      return prev;
    });
  }, [playSound, fadeBgMusic]);

  const restartMain = useCallback(() => {
    playSound(SOUNDS.SUCCESS);
    fadeBgMusic(0, 300);
    setTimeout(() => fadeBgMusic(0.2, 500), 1500);
    setCurrentPage(0);
  }, [playSound, fadeBgMusic]);

  // BG Music Setup
  useEffect(() => {
    const audio = new Audio(SOUNDS.BG_MUSIC);
    audio.loop = true;
    audio.volume = 0;
    bgMusicRef.current = audio;

    return () => {
      audio.pause();
      bgMusicRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (bgMusicRef.current) {
      bgMusicRef.current.muted = isMuted;
      if (!isMuted && bgMusicRef.current.paused && currentPage > 0) {
        bgMusicRef.current.play().catch(() => {});
        fadeBgMusic(0.2, 2000);
      }
    }
  }, [isMuted, currentPage, fadeBgMusic]);

  const startWithMusic = () => {
    if (bgMusicRef.current && bgMusicRef.current.paused) {
      bgMusicRef.current.play().catch(err => console.log('Autoplay blocked:', err));
      fadeBgMusic(0.2, 2000);
    }
    nextMain();
  };

  // Speech Recognition Setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'ar-SA';

      recognition.onresult = (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
        setVoiceFeedback(transcript);
        
        let recognized = false;
        if (transcript.includes('التالي') || transcript.includes('تعدي') || transcript.includes('بعده')) {
          nextMain();
          recognized = true;
        } else if (transcript.includes('السابق') || transcript.includes('ارجع') || transcript.includes('اللي فات')) {
          prevMain();
          recognized = true;
        } else if (transcript.includes('ابدأ') || transcript.includes('البداية') || transcript.includes('من جديد')) {
          restartMain();
          recognized = true;
        }

        if (recognized) {
          playSound(SOUNDS.VOICE_COMMAND);
          fadeBgMusic(0.05, 300);
          setTimeout(() => fadeBgMusic(0.2, 800), 1200);
        }

        setTimeout(() => setVoiceFeedback(null), 3000);
      };

      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => {
        if (isListening) recognition.start();
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isListening, nextMain, prevMain, restartMain, playSound, fadeBgMusic]);

  const toggleListening = () => {
    playSound(SOUNDS.CLICK);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FEFCE8] text-[#422006] overflow-hidden font-sans select-none flex flex-col p-8">
      {/* Voice and Sound Controls */}
      <div className="fixed top-8 left-8 z-50 flex flex-col items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleListening}
          className={`p-5 rounded-full shadow-2xl transition-all border-4 ${
            isListening 
              ? 'bg-red-500 border-red-200 text-white animate-pulse' 
              : 'bg-white border-[#FDE047] text-[#854D0E]'
          }`}
        >
          {isListening ? <Mic size={32} /> : <MicOff size={32} />}
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMuted(!isMuted)}
          className="p-3 bg-white rounded-full shadow-lg border-2 border-[#FACC15] text-[#854D0E]"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </motion.button>

        <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#854D0E] shadow-sm">
          {isListening ? 'أنا أسمعك...' : 'تحكم بصوتك'}
        </span>
        
        <AnimatePresence>
          {voiceFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 bg-[#4ADE80] text-white px-4 py-2 rounded-2xl shadow-lg text-sm font-bold border-2 border-white"
            >
              "{voiceFeedback}"
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {currentPage === 0 && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center flex-grow p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 3 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="mb-10"
            >
              <div className="w-24 h-24 bg-[#FACC15] rounded-[2rem] flex items-center justify-center shadow-2xl relative">
                <span className="text-6xl">🍎</span>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                  className="absolute -top-6 -right-6"
                >
                  <Sun size={64} className="text-[#FDE047] fill-current" />
                </motion.div>
              </div>
            </motion.div>
            <h1 className="text-6xl font-black text-[#92400E] mb-6 tracking-tight leading-tight">
              حكاية بستان الفواكه
            </h1>
            <p className="text-2xl text-[#92400E] mb-10 max-w-lg leading-relaxed opacity-90">
              انضم إلى <span className="font-black text-[#854D0E]">ميمو القرد</span> و <span className="font-black text-red-600">بيري الفراولة</span> في مغامرة سحرية لاكتشاف أسرار الفواكه!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/60 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-[#FDE047] shadow-sm flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-[#FDE047] rounded-full flex items-center justify-center text-4xl shadow-md border-4 border-white mb-4">🐒</div>
                <h3 className="font-black text-xl text-[#854D0E] mb-2">ميمو القرد</h3>
                <p className="text-sm text-[#92400E] leading-relaxed">
                  ذكـي ومغـامر، يحب القفز بين أشجار البستان واكتشاف أسرار الفواكه اللذيذة!
                </p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white/60 backdrop-blur-sm p-6 rounded-[2rem] border-2 border-red-200 shadow-sm flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-[#F87171] rounded-full flex items-center justify-center text-4xl shadow-md border-4 border-white mb-4">🍓</div>
                <h3 className="font-black text-xl text-red-600 mb-2">بيري الفراولة</h3>
                <p className="text-sm text-red-900 leading-relaxed">
                  حكيمـة ولطيفة، تعرف كل أسرار الصحة والفوائد المذهلة التي تمنحنا القوة!
                </p>
              </motion.div>
            </div>
            <div className="flex gap-6">
              <button
                onClick={startWithMusic}
                className="btn-primary flex items-center gap-4 text-2xl"
              >
                ابدأ الرحلة
                <ChevronLeft size={32} />
              </button>
            </div>
          </motion.div>
        )}

        {currentPage > 0 && currentPage <= FRUITS.length && (
          <FruitPage 
            fruit={FRUITS[currentPage - 1]} 
            onNext={nextMain} 
            onPrev={prevMain}
            isLast={currentPage === FRUITS.length}
          />
        )}

        {currentPage === totalPages - 1 && (
          <motion.div
            key="outro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center flex-grow p-6 text-center"
          >
            <div className="flex gap-6 mb-10 transform scale-125">
              <span className="text-6xl">✨</span>
              <span className="text-6xl">🏆</span>
              <span className="text-6xl">✨</span>
            </div>
            <h2 className="text-5xl font-black text-[#78350F] mb-8 leading-tight">
              يا لك من بطل رائع!
            </h2>
            <p className="text-2xl text-[#92400E] mb-12 max-w-xl leading-relaxed">
              لقد أتممت مغامرة البستان وتعرفت على أسرار أصدقائك الفواكه. لا تنسَ أن التنوع هو سر الجمال والصحة!
            </p>
            <button
              onClick={restartMain}
              className="btn-secondary text-2xl px-12"
            >
              مغامرة جديدة
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress Footer Bar */}
      {currentPage > 0 && (
        <motion.footer 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="mt-8 flex items-center justify-between bg-[#FDE047] rounded-3xl p-4 px-10 shadow-lg border-2 border-[#FACC15]"
        >
          <div className="flex gap-10 items-center">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌟</span>
              <span className="font-black text-[#854D0E]">التقدم في الحكاية:</span>
              <div className="w-48 h-3 bg-white/50 rounded-full overflow-hidden">
                <motion.div 
                   className="h-full bg-[#4ADE80]"
                   initial={{ width: 0 }}
                   animate={{ width: `${(currentPage / (totalPages - 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3 space-x-reverse">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-400"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-red-400"></div>
              <div className="w-8 h-8 rounded-full border-2 border-white bg-green-400"></div>
            </div>
            <span className="text-sm font-bold text-[#854D0E]">أصدقاؤك يتعلمون معك</span>
          </div>
        </motion.footer>
      )}
    </div>
  );
}

function FruitPage({ fruit, onNext, onPrev, isLast }: { fruit: FruitInfo; onNext: () => void; onPrev: () => void; isLast: boolean }) {
  return (
    <motion.div
      key={fruit.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="flex-grow flex items-center justify-center"
    >
      <div className="story-card-vibrant w-full max-w-6xl p-10 md:p-14 border-[#FDE047]">
        {/* Corner Decoration */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-[#FEF08A] rounded-br-[100%] -z-0 opacity-40"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Section */}
          <div className="lg:col-span-7 text-right">
            <div className="flex justify-between items-start mb-6">
               <span className="fruit-feature-tag">{fruit.arabicType}</span>
               <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <motion.div 
                      animate={{ 
                        y: [0, -15, 0],
                        rotate: [0, -10, 10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 1.5,
                        ease: "easeInOut" 
                      }}
                      className="w-16 h-16 bg-[#FDE047] rounded-full flex items-center justify-center text-3xl shadow-lg border-2 border-white cursor-help"
                      title="ميمو القرد"
                    >
                      🐒
                    </motion.div>
                  </div>
                  <div className="flex flex-col items-center">
                    <motion.div 
                      animate={{ 
                        y: [0, -5, 0],
                        rotateX: [0, 20, 0]
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2.5,
                        delay: 0.5,
                        ease: "linear"
                      }}
                      className="w-16 h-16 bg-[#F87171] rounded-full flex items-center justify-center text-3xl shadow-lg border-2 border-white"
                    >
                      🍓
                    </motion.div>
                  </div>
               </div>
            </div>
            
            <h2 className="text-6xl font-black mb-2 text-[#78350F] leading-tight">
              {fruit.arabicName}
            </h2>
            <div className="mb-6 flex justify-end">
              <span className="bg-[#FEF9C3] text-[#854D0E] px-4 py-1 rounded-full text-xl font-bold border-2 border-[#FDE047] shadow-sm">
                نطق الاسم: {fruit.pronunciation}
              </span>
            </div>
            
            <p className="text-2xl text-[#92400E] mb-6 leading-relaxed font-bold opacity-90">
              {fruit.description}
            </p>

            {/* Character Dialogues */}
            <div className="space-y-4 mb-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-start gap-4 flex-row-reverse text-right bg-white/50 p-4 rounded-2xl border-2 border-[#FDE047]/30 group"
              >
                <motion.div 
                  animate={{ 
                    y: [0, -12, 0],
                    scale: [1, 1.15, 1],
                    rotate: [0, -5, 5, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 2,
                    ease: "easeInOut"
                  }}
                  className="w-14 h-14 rounded-full bg-[#FDE047] flex-shrink-0 flex items-center justify-center text-3xl border-2 border-white shadow-md -mt-2 -mr-2 z-10"
                >
                  🐒
                </motion.div>
                <div className="pr-2">
                  <p className="font-black text-[#854D0E] text-sm flex items-center gap-2 justify-end">
                    <span>ميمو يكتشف</span>
                    <span className="w-2 h-2 bg-[#FDE047] rounded-full animate-pulse"></span>
                  </p>
                  <p className="text-lg italic text-[#92400E]">"{fruit.mimoDialogue}"</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="flex items-start gap-4 flex-row-reverse text-right bg-red-50/50 p-4 rounded-2xl border-2 border-red-200/30 group"
              >
                <motion.div 
                  animate={{ 
                    y: [0, -5, 0],
                    rotateX: [0, 15, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3,
                    ease: "easeInOut"
                   }}
                  className="w-14 h-14 rounded-full bg-[#F87171] flex-shrink-0 flex items-center justify-center text-3xl border-2 border-white shadow-md -mt-2 -mr-2 z-10"
                >
                  🍓
                </motion.div>
                <div className="pr-2">
                  <p className="font-black text-red-600 text-sm flex items-center gap-2 justify-end">
                    <span>بيري تنصح</span>
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                  </p>
                  <p className="text-lg italic text-red-900">"{fruit.berryDialogue}"</p>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {fruit.benefits.map((benefit, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ 
                    delay: idx * 0.15,
                    type: "spring",
                    stiffness: 100 
                  }}
                  className={`${fruit.bgColor} rounded-2xl p-5 flex items-center justify-end gap-4 border-2 ${fruit.borderColor} shadow-sm cursor-pointer transition-shadow hover:shadow-md group`}
                >
                  <span className={`text-lg font-black ${fruit.highlightColor}`}>{benefit}</span>
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-inner group-hover:bg-[#FDE047] transition-colors">
                    {fruit.benefitIcons[idx] || "✨"}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 justify-end">
              <button
                onClick={onPrev}
                className="btn-secondary"
              >
                عودة
              </button>
              <button
                onClick={onNext}
                className="btn-primary"
              >
                {isLast ? "نهاية الحكاية" : "تابع الرحلة ✨"}
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              className="relative"
              whileHover={{ rotate: 2, scale: 1.02 }}
            >
              <img 
                src={fruit.imageUrl} 
                alt={fruit.arabicName}
                referrerPolicy="no-referrer"
                className="rounded-[3rem] shadow-2xl relative z-10 w-full aspect-square object-cover border-8 border-white"
              />
              {/* Big Floating Emoji */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -top-10 -right-10 text-8xl z-20 drop-shadow-lg"
              >
                {fruit.emoji}
              </motion.div>
            </motion.div>
          </div>
        </div>
        
        {/* Background Emojis */}
        <div className="absolute bottom-[-40px] left-[-40px] text-[180px] opacity-[0.05] pointer-events-none -rotate-12">
          {fruit.emoji}
        </div>
      </div>
    </motion.div>
  );
}
