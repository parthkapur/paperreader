import * as pdfjsLib from 'pdfjs-dist';

// Use local worker file served from public directory
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';

export interface ExtractedText {
  text: string;
  words: Array<{
    text: string;
    index: number;
    length: number;
  }>;
}

export const extractTextFromPDF = async (file: File): Promise<ExtractedText> => {
  try {
    // Validate file type
    if (file.type !== 'application/pdf') {
      throw new Error('Please select a PDF file');
    }

    // Validate file size (limit to 50MB)
    if (file.size > 50 * 1024 * 1024) {
      throw new Error('File is too large. Please select a PDF smaller than 50MB');
    }

    const arrayBuffer = await file.arrayBuffer();
    
    // Configure PDF.js options
    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
      cMapPacked: true,
    });
    
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    const words: Array<{ text: string; index: number; length: number }> = [];
    
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      let pageText = '';
      textContent.items.forEach((item: any) => {
        if (item.str) {
          pageText += item.str + ' ';
        }
      });
      
      const startIndex = fullText.length;
      fullText += pageText + '\n\n';
      
      const pageWords = pageText.split(/\s+/).filter(word => word.trim());
      let currentIndex = startIndex;
      
      // eslint-disable-next-line no-loop-func
      pageWords.forEach(word => {
        const wordIndex = fullText.indexOf(word, currentIndex);
        if (wordIndex !== -1) {
          words.push({
            text: word,
            index: wordIndex,
            length: word.length
          });
          currentIndex = wordIndex + word.length;
        }
      });
    }
    
    return {
      text: fullText.trim(),
      words
    };
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF');
  }
};