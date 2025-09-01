import { useState, useRef, useCallback, useEffect } from 'react';

interface Word {
  text: string;
  index: number;
  length: number;
}

interface UseSpeechSynthesisProps {
  text: string;
  words: Word[];
  onWordChange?: (index: number) => void;
}

export const useSpeechSynthesis = ({ text, words, onWordChange }: UseSpeechSynthesisProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const currentPositionRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      setAvailableVoices(voices);
      
      if (voices.length > 0 && !selectedVoice) {
        const englishVoice = voices.find(voice => voice.lang.startsWith('en'));
        setSelectedVoice(englishVoice || voices[0]);
      }
    };

    loadVoices();
    speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [selectedVoice]);

  const estimateWordIndex = useCallback((charIndex: number): number => {
    if (!words.length) return 0;
    
    for (let i = 0; i < words.length; i++) {
      if (charIndex <= words[i].index + words[i].length) {
        return i;
      }
    }
    return words.length - 1;
  }, [words]);

  const startWordTracking = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      if (utteranceRef.current && !speechSynthesis.paused) {
        const charIndex = currentPositionRef.current;
        const wordIndex = estimateWordIndex(charIndex);
        
        if (wordIndex !== currentWordIndex) {
          setCurrentWordIndex(wordIndex);
          onWordChange?.(wordIndex);
        }
        
        currentPositionRef.current += Math.ceil(rate * 5);
      }
    }, 100);
  }, [currentWordIndex, estimateWordIndex, onWordChange, rate]);

  const speak = useCallback((startFromIndex: number = 0) => {
    if (!text || !words.length) return;

    speechSynthesis.cancel();

    const startWord = words[startFromIndex];
    const textToSpeak = startFromIndex > 0 ? text.substring(startWord.index) : text;
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = rate;
    utterance.volume = volume;
    utterance.voice = selectedVoice;
    
    currentPositionRef.current = startFromIndex > 0 ? startWord.index : 0;
    setCurrentWordIndex(startFromIndex);
    onWordChange?.(startFromIndex);

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
      startWordTracking();
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };

    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);
  }, [text, words, rate, volume, selectedVoice, onWordChange, startWordTracking]);

  const pause = useCallback(() => {
    if (isPlaying && !isPaused) {
      speechSynthesis.pause();
      setIsPaused(true);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [isPlaying, isPaused]);

  const resume = useCallback(() => {
    if (isPlaying && isPaused) {
      speechSynthesis.resume();
      setIsPaused(false);
      startWordTracking();
    }
  }, [isPlaying, isPaused, startWordTracking]);

  const stop = useCallback(() => {
    speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentWordIndex(0);
    currentPositionRef.current = 0;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  }, []);

  const jumpToWord = useCallback((wordIndex: number) => {
    if (wordIndex >= 0 && wordIndex < words.length) {
      if (isPlaying) {
        speechSynthesis.cancel();
      }
      speak(wordIndex);
    }
  }, [words, isPlaying, speak]);

  return {
    isPlaying,
    isPaused,
    currentWordIndex,
    rate,
    volume,
    availableVoices,
    selectedVoice,
    setRate,
    setVolume,
    setSelectedVoice,
    speak: () => speak(0),
    pause,
    resume,
    stop,
    jumpToWord
  };
};