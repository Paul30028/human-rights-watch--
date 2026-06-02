/**
 * 在文本中高亮匹配的关键词
 * @param text 原始文本
 * @param keyword 要高亮的关键词
 * @returns 包含高亮标记的对象数组
 */
export interface HighlightPart {
  text: string;
  isHighlight: boolean;
}

export function highlightKeyword(text: string, keyword: string): HighlightPart[] {
  if (!keyword.trim()) {
    return [{ text, isHighlight: false }];
  }

  const parts: HighlightPart[] = [];
  const regex = new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const textParts = text.split(regex);

  textParts.forEach((part) => {
    if (part) {
      const isHighlight = regex.test(part);
      // Reset regex lastIndex after test
      regex.lastIndex = 0;
      parts.push({
        text: part,
        isHighlight: part.toLowerCase() === keyword.toLowerCase(),
      });
    }
  });

  return parts;
}

/**
 * 获取文本摘要（前N个字符，包含关键词）
 */
export function getExcerpt(text: string, keyword: string, maxLength: number = 150): string {
  if (!keyword.trim()) {
    return text.substring(0, maxLength) + (text.length > maxLength ? '...' : '');
  }

  const keywordIndex = text.toLowerCase().indexOf(keyword.toLowerCase());

  if (keywordIndex === -1) {
    // 关键词不在文本中，返回开头
    return text.substring(0, maxLength) + (text.length > maxLength ? '...' : '');
  }

  // 计算摘要范围，确保关键词在中间
  const startIndex = Math.max(0, keywordIndex - Math.floor(maxLength / 3));
  const endIndex = Math.min(text.length, startIndex + maxLength);

  let excerpt = text.substring(startIndex, endIndex);

  // 添加省略号
  if (startIndex > 0) {
    excerpt = '...' + excerpt;
  }
  if (endIndex < text.length) {
    excerpt = excerpt + '...';
  }

  return excerpt;
}
