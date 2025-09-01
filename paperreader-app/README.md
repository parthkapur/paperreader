# PaperReader - Voice Dream Clone

A complete replica of Voice Dream Reader for reading academic papers with text-to-speech functionality.

## Features

🎯 **Core Features:**
- PDF upload and text extraction using PDF.js
- Text-to-speech with Web Speech API
- Word-by-word highlighting during speech
- Play, pause, stop, and resume controls
- Speed and volume controls
- Voice selection from available system voices

📖 **Reading Features:**
- Auto-scrolling to follow current word
- Click any word to jump to that position
- Section detection and navigation
- Bookmark system for saving positions
- Progress tracking with percentage

🎛️ **Advanced Controls:**
- Speed control (0.5x to 2x)
- Volume control
- Multiple voice options
- Jump to specific word or percentage
- Document sections auto-detection

## How to Use

### Getting Started

1. **Start the application:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

2. **Upload a PDF:**
   - Click the upload area or drag and drop a PDF file
   - Wait for text extraction to complete

### Reading Controls

- **Play**: Click the play button to start reading from the beginning
- **Pause/Resume**: Click pause to stop, then play to resume
- **Stop**: Stop playback and return to beginning
- **Speed**: Adjust reading speed from 0.5x to 2x
- **Volume**: Control audio volume
- **Voice**: Select from available system voices

### Navigation

- **Word Navigation**: Click any word in the text to jump to that position
- **Sections**: Use the left panel to navigate to detected document sections
- **Bookmarks**: Save your current position with custom bookmark names
- **Jump To**: Enter a word number or percentage to jump directly

### Sections Panel
The app automatically detects document sections based on:
- ALL CAPS headings
- Numbered sections (1., 2., etc.)
- Common academic sections (Abstract, Introduction, etc.)
- Short lines that appear to be headings

### Bookmarks Panel
- Add bookmarks at your current reading position
- Name your bookmarks for easy reference
- Click any bookmark to jump to that position
- Delete bookmarks you no longer need

## Technical Details

### Built With
- **React 18** with TypeScript
- **PDF.js** for PDF text extraction
- **Web Speech API** for text-to-speech
- **Modern ES6+** JavaScript features

### Browser Compatibility
- Chrome/Edge: Full feature support
- Firefox: Full feature support
- Safari: Full feature support
- Mobile browsers: Responsive design included

### Performance
- Efficient text extraction and word mapping
- Smooth scrolling and highlighting
- Minimal memory usage
- Works offline after initial load

## Project Structure

```
src/
├── components/
│   ├── FileUpload.tsx      # PDF upload component
│   ├── TextDisplay.tsx     # Text display with highlighting
│   ├── PlaybackControls.tsx # Audio playback controls
│   └── NavigationPanel.tsx  # Sections and bookmarks
├── hooks/
│   └── useSpeechSynthesis.ts # TTS functionality hook
├── utils/
│   └── pdfProcessor.ts     # PDF text extraction
└── App.tsx                # Main application component
```

## Features Comparison with Voice Dream

| Feature | PaperReader | Voice Dream |
|---------|-------------|-------------|
| PDF Reading | ✅ | ✅ |
| TTS with Highlighting | ✅ | ✅ |
| Speed Control | ✅ | ✅ |
| Voice Selection | ✅ | ✅ |
| Bookmarks | ✅ | ✅ |
| Section Navigation | ✅ | ✅ |
| Offline Support | ✅ | ✅ |
| Word-level Navigation | ✅ | ✅ |
| Progress Tracking | ✅ | ✅ |
| Responsive Design | ✅ | ❌ (Mobile app) |

## Available Scripts

### `npm start`
Runs the app in development mode. The page will reload if you make edits.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder with optimized performance.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Development

### Adding New Features

The modular architecture makes it easy to add new features:

1. **New Components**: Add to `src/components/`
2. **Business Logic**: Add custom hooks to `src/hooks/`
3. **Utilities**: Add helper functions to `src/utils/`

## Troubleshooting

### PDF Worker Loading Issues
If you encounter errors like "Failed to fetch dynamically imported module" when uploading PDFs:

1. **Automatic Fix**: The setup script should handle this automatically
2. **Manual Fix**: Run the setup script:
   ```bash
   ./setup.sh
   ```
3. **Alternative Manual Fix**: Copy the worker file manually:
   ```bash
   cp node_modules/pdfjs-dist/build/pdf.worker.min.mjs public/pdf.worker.min.js
   ```

### Common Issues

**Upload Issues:**
- Ensure the PDF file is smaller than 50MB
- Only PDF files are supported
- Some password-protected PDFs may not work

**Audio Issues:**
- Ensure your browser supports Web Speech API (all modern browsers do)
- Check browser audio permissions
- Try different voices if one doesn't work

**Performance Issues:**
- Large PDFs (>20MB) may take longer to process
- Close other browser tabs for better performance
- Try refreshing the page if it becomes unresponsive

## Browser Support

- ✅ Chrome 80+
- ✅ Firefox 70+
- ✅ Safari 14+
- ✅ Edge 80+
- ⚠️ Internet Explorer: Not supported

## License

Open source - feel free to use and modify for your academic reading needs!
