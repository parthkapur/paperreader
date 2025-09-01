import React, { useEffect, useRef } from 'react';

interface Word {
  text: string;
  index: number;
  length: number;
}

interface TextDisplayProps {
  text: string;
  words: Word[];
  currentWordIndex: number;
  onWordClick?: (index: number) => void;
}

export const TextDisplay: React.FC<TextDisplayProps> = ({ 
  text, 
  words, 
  currentWordIndex, 
  onWordClick 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (currentWordRef.current && containerRef.current) {
      const container = containerRef.current;
      const currentWord = currentWordRef.current;
      
      const containerRect = container.getBoundingClientRect();
      const wordRect = currentWord.getBoundingClientRect();
      
      const scrollTop = container.scrollTop;
      const containerHeight = containerRect.height;
      const wordTop = wordRect.top - containerRect.top + scrollTop;
      
      if (wordTop < scrollTop || wordTop > scrollTop + containerHeight - 100) {
        container.scrollTo({
          top: Math.max(0, wordTop - containerHeight / 2),
          behavior: 'smooth'
        });
      }
    }
  }, [currentWordIndex]);

  const renderTextWithHighlights = () => {
    if (!text || words.length === 0) {
      return <div>{text}</div>;
    }

    const elements: React.ReactElement[] = [];
    let lastIndex = 0;

    words.forEach((word, index) => {
      if (word.index > lastIndex) {
        const beforeText = text.slice(lastIndex, word.index);
        elements.push(
          <span key={`before-${index}`}>{beforeText}</span>
        );
      }

      const isCurrentWord = index === currentWordIndex;
      elements.push(
        <span
          key={`word-${index}`}
          ref={isCurrentWord ? currentWordRef : undefined}
          onClick={() => onWordClick?.(index)}
          style={{
            backgroundColor: isCurrentWord ? '#ffeb3b' : 'transparent',
            color: isCurrentWord ? '#000' : 'inherit',
            cursor: 'pointer',
            padding: '2px',
            borderRadius: '3px',
            transition: 'all 0.2s ease'
          }}
        >
          {word.text}
        </span>
      );

      lastIndex = word.index + word.length;
    });

    if (lastIndex < text.length) {
      elements.push(
        <span key="final">{text.slice(lastIndex)}</span>
      );
    }

    return elements;
  };

  return (
    <div 
      ref={containerRef}
      style={{
        height: '400px',
        overflowY: 'auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#fff',
        fontFamily: 'Georgia, serif',
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#333'
      }}
    >
      {renderTextWithHighlights()}
    </div>
  );
};