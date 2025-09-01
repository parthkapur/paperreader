import React, { useState, useMemo } from 'react';

interface Word {
  text: string;
  index: number;
  length: number;
}

interface Bookmark {
  id: string;
  name: string;
  wordIndex: number;
  position: number;
}

interface NavigationPanelProps {
  text: string;
  words: Word[];
  currentWordIndex: number;
  onJumpToWord: (index: number) => void;
  onJumpToPosition: (position: number) => void;
}

export const NavigationPanel: React.FC<NavigationPanelProps> = ({
  text,
  words,
  currentWordIndex,
  onJumpToWord,
  onJumpToPosition
}) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [bookmarkName, setBookmarkName] = useState('');
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [jumpToInput, setJumpToInput] = useState('');

  const sections = useMemo(() => {
    if (!text) return [];
    
    const lines = text.split('\n');
    const sectionHeaders: Array<{
      title: string;
      position: number;
      wordIndex: number;
    }> = [];
    
    let position = 0;
    lines.forEach((line, index) => {
      const trimmed = line.trim();
      
      if (trimmed.length > 0 && (
        /^[A-Z][A-Z\s]{10,}$/.test(trimmed) ||
        /^\d+\.\s/.test(trimmed) ||
        /^(Abstract|Introduction|Methodology|Results|Discussion|Conclusion|References)/i.test(trimmed) ||
        (trimmed.length < 100 && /^[A-Z]/.test(trimmed) && !trimmed.endsWith('.'))
      )) {
        const wordIndex = words.findIndex(word => word.index >= position);
        sectionHeaders.push({
          title: trimmed.length > 50 ? trimmed.substring(0, 47) + '...' : trimmed,
          position,
          wordIndex: wordIndex >= 0 ? wordIndex : 0
        });
      }
      
      position += line.length + 1;
    });
    
    return sectionHeaders;
  }, [text, words]);

  const addBookmark = () => {
    if (bookmarkName.trim() && words[currentWordIndex]) {
      const newBookmark: Bookmark = {
        id: Date.now().toString(),
        name: bookmarkName.trim(),
        wordIndex: currentWordIndex,
        position: words[currentWordIndex].index
      };
      
      setBookmarks(prev => [...prev, newBookmark].sort((a, b) => a.wordIndex - b.wordIndex));
      setBookmarkName('');
    }
  };

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(bookmark => bookmark.id !== id));
  };

  const handleJumpTo = () => {
    const input = jumpToInput.trim();
    if (!input) return;

    if (input.includes('%')) {
      const percentage = parseFloat(input.replace('%', ''));
      if (!isNaN(percentage) && percentage >= 0 && percentage <= 100) {
        const targetWordIndex = Math.floor((percentage / 100) * words.length);
        onJumpToWord(targetWordIndex);
      }
    } else {
      const wordIndex = parseInt(input);
      if (!isNaN(wordIndex) && wordIndex >= 0 && wordIndex < words.length) {
        onJumpToWord(wordIndex);
      }
    }
    setJumpToInput('');
  };

  const progressPercentage = words.length > 0 ? (currentWordIndex / words.length) * 100 : 0;

  return (
    <div style={{
      width: '300px',
      height: '400px',
      backgroundColor: '#f8f9fa',
      border: '1px solid #dee2e6',
      borderRadius: '8px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header with tabs */}
      <div style={{
        display: 'flex',
        backgroundColor: '#e9ecef',
        borderBottom: '1px solid #dee2e6'
      }}>
        <button
          onClick={() => setShowBookmarks(false)}
          style={{
            flex: 1,
            padding: '10px',
            border: 'none',
            backgroundColor: !showBookmarks ? '#007bff' : 'transparent',
            color: !showBookmarks ? 'white' : '#495057',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          📄 Sections
        </button>
        <button
          onClick={() => setShowBookmarks(true)}
          style={{
            flex: 1,
            padding: '10px',
            border: 'none',
            backgroundColor: showBookmarks ? '#007bff' : 'transparent',
            color: showBookmarks ? 'white' : '#495057',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          🔖 Bookmarks
        </button>
      </div>

      {/* Progress bar */}
      <div style={{
        padding: '10px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #dee2e6'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '8px',
          fontSize: '12px',
          color: '#6c757d'
        }}>
          <span>Progress</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div style={{
          height: '4px',
          backgroundColor: '#e9ecef',
          borderRadius: '2px',
          overflow: 'hidden'
        }}>
          <div style={{
            height: '100%',
            backgroundColor: '#007bff',
            width: `${progressPercentage}%`,
            transition: 'width 0.3s ease'
          }} />
        </div>
      </div>

      {/* Jump to position */}
      <div style={{
        padding: '10px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #dee2e6'
      }}>
        <div style={{
          display: 'flex',
          gap: '5px'
        }}>
          <input
            type="text"
            placeholder="Word # or %"
            value={jumpToInput}
            onChange={(e) => setJumpToInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleJumpTo()}
            style={{
              flex: 1,
              padding: '6px 8px',
              border: '1px solid #ced4da',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          />
          <button
            onClick={handleJumpTo}
            style={{
              padding: '6px 12px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Go
          </button>
        </div>
      </div>

      {/* Content area */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '10px'
      }}>
        {!showBookmarks ? (
          // Sections view
          <div>
            <h4 style={{ 
              margin: '0 0 10px 0', 
              fontSize: '14px', 
              color: '#495057' 
            }}>
              Document Sections
            </h4>
            {sections.length === 0 ? (
              <p style={{
                fontSize: '12px',
                color: '#6c757d',
                fontStyle: 'italic'
              }}>
                No clear sections detected
              </p>
            ) : (
              sections.map((section, index) => (
                <div
                  key={index}
                  onClick={() => onJumpToWord(section.wordIndex)}
                  style={{
                    padding: '8px',
                    marginBottom: '4px',
                    backgroundColor: currentWordIndex >= section.wordIndex && 
                      (index === sections.length - 1 || currentWordIndex < sections[index + 1].wordIndex)
                      ? '#e3f2fd' : '#fff',
                    border: '1px solid #e9ecef',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => {
                    if (e.currentTarget.style.backgroundColor === 'rgb(255, 255, 255)') {
                      e.currentTarget.style.backgroundColor = '#f8f9fa';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (e.currentTarget.style.backgroundColor === 'rgb(248, 249, 250)') {
                      e.currentTarget.style.backgroundColor = '#fff';
                    }
                  }}
                >
                  {section.title}
                </div>
              ))
            )}
          </div>
        ) : (
          // Bookmarks view
          <div>
            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ 
                margin: '0 0 10px 0', 
                fontSize: '14px', 
                color: '#495057' 
              }}>
                Add Bookmark
              </h4>
              <div style={{ display: 'flex', gap: '5px' }}>
                <input
                  type="text"
                  placeholder="Bookmark name"
                  value={bookmarkName}
                  onChange={(e) => setBookmarkName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addBookmark()}
                  style={{
                    flex: 1,
                    padding: '6px 8px',
                    border: '1px solid #ced4da',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}
                />
                <button
                  onClick={addBookmark}
                  disabled={!bookmarkName.trim()}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: bookmarkName.trim() ? '#007bff' : '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: bookmarkName.trim() ? 'pointer' : 'not-allowed',
                    fontSize: '12px'
                  }}
                >
                  Add
                </button>
              </div>
            </div>

            <h4 style={{ 
              margin: '0 0 10px 0', 
              fontSize: '14px', 
              color: '#495057' 
            }}>
              Saved Bookmarks
            </h4>
            {bookmarks.length === 0 ? (
              <p style={{
                fontSize: '12px',
                color: '#6c757d',
                fontStyle: 'italic'
              }}>
                No bookmarks saved
              </p>
            ) : (
              bookmarks.map((bookmark) => (
                <div
                  key={bookmark.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '8px',
                    marginBottom: '4px',
                    backgroundColor: currentWordIndex === bookmark.wordIndex ? '#e3f2fd' : '#fff',
                    border: '1px solid #e9ecef',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}
                >
                  <div
                    onClick={() => onJumpToWord(bookmark.wordIndex)}
                    style={{
                      flex: 1,
                      cursor: 'pointer',
                      color: '#495057'
                    }}
                  >
                    {bookmark.name}
                  </div>
                  <button
                    onClick={() => removeBookmark(bookmark.id)}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer',
                      fontSize: '10px'
                    }}
                  >
                    ×
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};