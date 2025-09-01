import React from 'react';

interface PlaybackControlsProps {
  isPlaying: boolean;
  isPaused: boolean;
  rate: number;
  volume: number;
  availableVoices: SpeechSynthesisVoice[];
  selectedVoice: SpeechSynthesisVoice | null;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRateChange: (rate: number) => void;
  onVolumeChange: (volume: number) => void;
  onVoiceChange: (voice: SpeechSynthesisVoice) => void;
}

export const PlaybackControls: React.FC<PlaybackControlsProps> = ({
  isPlaying,
  isPaused,
  rate,
  volume,
  availableVoices,
  selectedVoice,
  onPlay,
  onPause,
  onResume,
  onStop,
  onRateChange,
  onVolumeChange,
  onVoiceChange
}) => {
  const handlePlayPause = () => {
    if (!isPlaying) {
      onPlay();
    } else if (isPaused) {
      onResume();
    } else {
      onPause();
    }
  };

  const getPlayPauseIcon = () => {
    if (!isPlaying) return '▶️';
    if (isPaused) return '▶️';
    return '⏸️';
  };

  const getPlayPauseText = () => {
    if (!isPlaying) return 'Play';
    if (isPaused) return 'Resume';
    return 'Pause';
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      borderRadius: '10px',
      border: '1px solid #ddd'
    }}>
      {/* Main Controls */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        justifyContent: 'center'
      }}>
        <button
          onClick={handlePlayPause}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
        >
          <span style={{ fontSize: '18px' }}>{getPlayPauseIcon()}</span>
          {getPlayPauseText()}
        </button>

        <button
          onClick={onStop}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#dc3545'}
        >
          <span style={{ fontSize: '18px' }}>⏹️</span>
          Stop
        </button>
      </div>

      {/* Speed and Volume Controls */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '20px'
      }}>
        <div>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Speed: {rate}x
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => onRateChange(parseFloat(e.target.value))}
            style={{
              width: '100%',
              height: '6px',
              backgroundColor: '#ddd',
              outline: 'none',
              borderRadius: '3px'
            }}
          />
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: '#666',
            marginTop: '4px'
          }}>
            <span>0.5x</span>
            <span>1x</span>
            <span>2x</span>
          </div>
        </div>

        <div>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#333'
          }}>
            Volume: {Math.round(volume * 100)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            style={{
              width: '100%',
              height: '6px',
              backgroundColor: '#ddd',
              outline: 'none',
              borderRadius: '3px'
            }}
          />
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: '#666',
            marginTop: '4px'
          }}>
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* Voice Selection */}
      <div>
        <label style={{
          display: 'block',
          marginBottom: '8px',
          fontWeight: 'bold',
          color: '#333'
        }}>
          Voice:
        </label>
        <select
          value={selectedVoice?.name || ''}
          onChange={(e) => {
            const voice = availableVoices.find(v => v.name === e.target.value);
            if (voice) onVoiceChange(voice);
          }}
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            backgroundColor: 'white',
            fontSize: '14px'
          }}
        >
          {availableVoices.map((voice) => (
            <option key={voice.name} value={voice.name}>
              {voice.name} ({voice.lang})
            </option>
          ))}
        </select>
      </div>

      {/* Status Indicator */}
      {isPlaying && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          padding: '8px',
          backgroundColor: isPaused ? '#ffc107' : '#28a745',
          color: 'white',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          <span>{isPaused ? '⏸️' : '🎵'}</span>
          {isPaused ? 'Paused' : 'Playing'}
        </div>
      )}
    </div>
  );
};