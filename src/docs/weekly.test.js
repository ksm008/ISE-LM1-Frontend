import { describe, expect, it } from 'vitest';
import { parseWeeklySlug, sortWeekly, weeklyLabel } from './weekly.js';

describe('주간 보안 동향 문서 이름', () => {
  it('날짜와 순번을 읽는다', () => {
    expect(parseWeeklySlug('2026-12-08-1')).toEqual({ year: 2026, month: 12, day: 8, seq: 1 });
    expect(parseWeeklySlug('2026-12-08')).toBeNull();
    expect(parseWeeklySlug('readme')).toBeNull();
  });

  it('최신 날짜·순번이 위로, 형식이 다른 이름은 맨 아래', () => {
    const docs = ['2026-11-30-1', 'notes', '2026-12-08-1', '2026-12-08-2', '2025-12-29-1'].map((slug) => ({ slug }));
    expect(sortWeekly(docs).map((d) => d.slug)).toEqual([
      '2026-12-08-2',
      '2026-12-08-1',
      '2026-11-30-1',
      '2025-12-29-1',
      'notes',
    ]);
  });

  it('발행일과 호수를 표시한다', () => {
    expect(weeklyLabel('2026-12-07-15')).toEqual({ date: '2026. 12. 7.', issue: '15호' });
    expect(weeklyLabel('notes')).toEqual({ date: 'notes', issue: '' });
  });
});
