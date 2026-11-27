// Simple text cleanup and word/character counter utility

function analyzeText(input) {
  const cleaned = input.trim().replace(/\s+/g, " ");
  const words = cleaned ? cleaned.split(" ").length : 0;
  const characters = cleaned.length;

  return {
    cleanedText: cleaned,
    wordCount: words,
    characterCount: characters,
  };
}

// Example usage
const sample = "   Quick   utility script   for cleaning up   spacing.  ";
console.log(analyzeText(sample));
