import { describe, expect, it } from 'vitest';
import { topicDocsDir } from './curriculum.js';

describe('학습 문서 폴더 이름', () => {
  it('항목 번호 + id', () => {
    expect(topicDocsDir('general')).toBe('01-general');
    expect(topicDocsDir('system-network')).toBe('02-system-network');
    expect(topicDocsDir('vulnerability')).toBe('03-vulnerability');
    expect(topicDocsDir('log-response')).toBe('04-log-response');
    expect(topicDocsDir('risk-management')).toBe('05-risk-management');
    expect(topicDocsDir('trends')).toBe('06-trends');
    expect(topicDocsDir('none')).toBeNull();
  });
});
