export function formatGBP(amount: number): string {
  if (Number.isInteger(amount)) {
    return `£${amount}`;
  }
  return `£${amount.toFixed(2)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return dateString;
  }
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export interface TextSegment {
  text: string;
  isBold: boolean;
}

export function parseBoldText(input: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /\*\*(.*?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        text: input.substring(lastIndex, match.index),
        isBold: false,
      });
    }
    segments.push({
      text: match[1],
      isBold: true,
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({
      text: input.substring(lastIndex),
      isBold: false,
    });
  }

  return segments;
}
