import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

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
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
    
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