#!/bin/bash

echo "Setting up PaperReader application..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Copy PDF.js worker file to public directory
echo "Setting up PDF.js worker..."
if [ -f "node_modules/pdfjs-dist/build/pdf.worker.min.mjs" ]; then
    cp node_modules/pdfjs-dist/build/pdf.worker.min.mjs public/pdf.worker.min.js
    echo "✅ PDF.js worker file copied successfully"
else
    echo "❌ PDF.js worker file not found - PDF functionality may not work"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "To start the application, run:"
echo "  npm start"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "To upload a PDF and test the application:"
echo "1. Click on the upload area or drag & drop a PDF file"
echo "2. Wait for text extraction to complete"
echo "3. Use the play button to start text-to-speech"
echo "4. Enjoy word-by-word highlighting and all Voice Dream features!"