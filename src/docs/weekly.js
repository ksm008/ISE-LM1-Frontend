// 주간 보안 동향: 백엔드 docs/weekly/security/YYYY-MM-DD-N.md (N = 문서 일련번호, 1호부터)
// 서버 타이머(deploy/weekly-trends)가 구글 드라이브의 "YYYY-MM-DD-N-최신-보안기술-동향.md" 를 이 이름으로 받아 둔다.

export const weeklyPath = '/weekly';
export const WEEKLY_SECTION = 'weekly';
export const WEEKLY_DIR = 'security';

const SLUG = /^(\d{4})-(\d{2})-(\d{2})-(\d+)$/;

/** 'YYYY-MM-DD-N' → { year, month, day, seq } (형식이 다르면 null) */
export function parseWeeklySlug(slug) {
  const m = SLUG.exec(slug);
  if (!m) return null;
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]), seq: Number(m[4]) };
}

/** 최신 문서가 위로: 날짜 역순, 같은 날은 순번 역순. 형식이 다른 이름은 맨 아래 */
export function sortWeekly(docs) {
  const key = (d) => {
    const p = parseWeeklySlug(d.slug);
    return p ? [p.year, p.month, p.day, p.seq] : null;
  };
  return [...docs].sort((a, b) => {
    const ka = key(a);
    const kb = key(b);
    if (!ka || !kb) return ka ? -1 : kb ? 1 : a.slug.localeCompare(b.slug);
    for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return kb[i] - ka[i];
    return 0;
  });
}

/** 목록에 보일 발행일과 호수(N = 문서 일련번호). 예) { date: '2026. 12. 7.', issue: '15호' } */
export function weeklyLabel(slug) {
  const p = parseWeeklySlug(slug);
  if (!p) return { date: slug, issue: '' };
  return { date: `${p.year}. ${p.month}. ${p.day}.`, issue: `${p.seq}호` };
}
