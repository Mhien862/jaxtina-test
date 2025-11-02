export const truncateText = (text: string, maxLines: number = 2): string => {
  const lines = text.split('\n');
  if (lines.length <= maxLines) {
    return text;
  }
  return lines.slice(0, maxLines).join('\n') + '...';
};

export const truncateByWords = (text: string, maxWords: number = 30): string => {
  const words = text.split(' ');
  if (words.length <= maxWords) {
    return text;
  }
  return words.slice(0, maxWords).join(' ') + '...';
};

export const truncateByChars = (text: string, maxChars: number = 150): string => {
  if (text.length <= maxChars) {
    return text;
  }
  return text.slice(0, maxChars) + '...';
};

