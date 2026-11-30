export type TextTransformAction =
  | 'uppercase'
  | 'lowercase'
  | 'title_case'
  | 'sentence_case'
  | 'remove_diacritics'
  | 'clean_whitespace';

export interface TextQuickStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  lines: number;
}

export function toVietnameseUppercase(text: string): string {
  return text.toLocaleUpperCase('vi-VN');
}

export function toVietnameseLowercase(text: string): string {
  return text.toLocaleLowerCase('vi-VN');
}

/**
 * Capitalizes the first character of every word (Vietnamese Unicode-safe).
 */
export function toVietnameseTitleCase(text: string): string {
  return text
    .toLocaleLowerCase('vi-VN')
    .replace(/(^|[\s\-/([{"'“‘])([\p{L}])/gu, (_match, prefix: string, letter: string) => {
      return `${prefix}${letter.toLocaleUpperCase('vi-VN')}`;
    });
}

/**
 * Capitalizes the first letter of each sentence or new line.
 */
export function toVietnameseSentenceCase(text: string): string {
  const lowered = text.toLocaleLowerCase('vi-VN');
  return lowered.replace(
    /(^|[.!?\n]+\s*)([\p{L}])/gu,
    (_match, prefix: string, letter: string) => {
      return `${prefix}${letter.toLocaleUpperCase('vi-VN')}`;
    }
  );
}

/**
 * Removes all Vietnamese tone marks and diacritics (including đ -> d, Đ -> D).
 */
export function removeVietnameseDiacritics(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFC');
}

/**
 * Trims leading/trailing whitespace on each line, collapses multiple spaces/tabs into one,
 * and limits excessive blank lines.
 */
export function cleanExtraWhitespace(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function applyTextTransform(text: string, action: TextTransformAction): string {
  switch (action) {
    case 'uppercase':
      return toVietnameseUppercase(text);
    case 'lowercase':
      return toVietnameseLowercase(text);
    case 'title_case':
      return toVietnameseTitleCase(text);
    case 'sentence_case':
      return toVietnameseSentenceCase(text);
    case 'remove_diacritics':
      return removeVietnameseDiacritics(text);
    case 'clean_whitespace':
      return cleanExtraWhitespace(text);
  }
}

export function getQuickTextStats(text: string): TextQuickStats {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  const lines = text.length === 0 ? 0 : text.replace(/\r\n/g, '\n').split('\n').length;

  return {
    characters,
    charactersNoSpaces,
    words,
    lines,
  };
}
