import React, { useState, useCallback } from 'react';
import './App.css';
import { FileUpload } from './components/FileUpload';
import { TextDisplay } from './components/TextDisplay';
import { PlaybackControls } from './components/PlaybackControls';
import { NavigationPanel } from './components/NavigationPanel';
import { extractTextFromPDF, ExtractedText } from './utils/pdfProcessor';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';

function App() {
  const [extractedText, setExtractedText] = useState<ExtractedText | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  const speechSynthesis = useSpeechSynthesis({
    text: extractedText?.text || '',
    words: extractedText?.words || [],
    onWordChange: setCurrentWordIndex
  });

  const handleFileSelect = useCallback(async (file: File) => {
    setIsLoading(true);
    setFileName(file.name);
    
    try {
      const result = await extractTextFromPDF(file);
      setExtractedText(result);
      setCurrentWordIndex(0);
    } catch (error) {
      console.error('Error processing PDF:', error);
      alert('Failed to process PDF. Please try again with a different file.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleWordClick = useCallback((wordIndex: number) => {
    speechSynthesis.jumpToWord(wordIndex);
    setCurrentWordIndex(wordIndex);
  }, [speechSynthesis]);

  const handleJumpToWord = useCallback((wordIndex: number) => {
    speechSynthesis.jumpToWord(wordIndex);
    setCurrentWordIndex(wordIndex);
  }, [speechSynthesis]);

  const handleJumpToPosition = useCallback((position: number) => {
    if (!extractedText?.words) return;
    
    const wordIndex = extractedText.words.findIndex(word => word.index >= position);
    if (wordIndex >= 0) {
      handleJumpToWord(wordIndex);
    }
  }, [extractedText?.words, handleJumpToWord]);

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        borderBottom: '2px solid #007bff',
        paddingBottom: '20px'
      }}>
        <h1 style={{ 
          color: '#007bff', 
          fontSize: '2.5em', 
          margin: '0',
          textShadow: '1px 1px 2px rgba(0,123,255,0.1)'
        }}>
          📖 PaperReader
        </h1>
        <p style={{ 
          color: '#6c757d', 
          fontSize: '1.1em',
          margin: '10px 0 0 0'
        }}>
          Voice Dream Reader Clone - Read Academic Papers with Text-to-Speech
        </p>
        {fileName && (
          <p style={{ 
            color: '#28a745', 
            fontSize: '1em',
            margin: '10px 0 0 0',
            fontWeight: 'bold'
          }}>
            📄 {fileName}
          </p>
        )}
      </header>

      {!extractedText ? (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          minHeight: '400px'
        }}>
          <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} />
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '300px 1fr',
          gap: '20px',
          alignItems: 'start'
        }}>
          {/* Left sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <PlaybackControls
              isPlaying={speechSynthesis.isPlaying}
              isPaused={speechSynthesis.isPaused}
              rate={speechSynthesis.rate}
              volume={speechSynthesis.volume}
              availableVoices={speechSynthesis.availableVoices}
              selectedVoice={speechSynthesis.selectedVoice}
              onPlay={speechSynthesis.speak}
              onPause={speechSynthesis.pause}
              onResume={speechSynthesis.resume}
              onStop={speechSynthesis.stop}
              onRateChange={speechSynthesis.setRate}
              onVolumeChange={speechSynthesis.setVolume}
              onVoiceChange={speechSynthesis.setSelectedVoice}
            />
            
            <NavigationPanel
              text={extractedText.text}
              words={extractedText.words}
              currentWordIndex={currentWordIndex}
              onJumpToWord={handleJumpToWord}
              onJumpToPosition={handleJumpToPosition}
            />
            
            <button
              onClick={() => {
                setExtractedText(null);
                setFileName('');
                setCurrentWordIndex(0);
                speechSynthesis.stop();
              }}
              style={{
                padding: '12px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#5a6268'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#6c757d'}
            >
              📄 Load New Document
            </button>
          </div>

          {/* Main content area */}
          <TextDisplay
            text={extractedText.text}
            words={extractedText.words}
            currentWordIndex={currentWordIndex}
            onWordClick={handleWordClick}
          />
        </div>
      )}

      <footer style={{ 
        textAlign: 'center', 
        marginTop: '40px',
        paddingTop: '20px',
        borderTop: '1px solid #dee2e6',
        color: '#6c757d',
        fontSize: '0.9em'
      }}>
        <p>
          Built with React & Web Speech API | Voice Dream Reader Clone
        </p>
        <p style={{ fontSize: '0.8em', marginTop: '5px' }}>
          Upload PDF documents and enjoy synchronized text-to-speech reading
        </p>
      </footer>
    </div>
  );
}

export default App;
