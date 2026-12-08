import { Suspense, lazy, useCallback, useState } from 'react';
import { Link } from 'react-router';
import { useDoc, useDocList } from './useDocs.js';
import { DocToc, DocTocSheet } from './DocToc.jsx';
import { useActiveHeading } from './useActiveHeading.js';
// 문서 표시(react-markdown, KaTeX 수식)는 문서 페이지를 열 때만 불러온다
const MarkdownDoc = lazy(() => import('./MarkdownDoc.jsx'));

const defaultLabel = (doc, i) => (
  <>
    <span className="docs-nav__num">{String(i + 1).padStart(2, '0')}</span>
    {doc.title}
  </>
);

/**
 * 문서 목록 | 본문 | 목차. 양옆 폭이 같아서 본문이 페이지 가운데에 온다 (Docs.css).
 * 백엔드 /api/docs/{section}/{dir} 의 문서를 보여 준다. docSlug 가 없으면 (정렬 후) 첫 문서.
 *
 * - docPath(slug): 문서 주소
 * - sort(docs): 목록 순서 (기본은 서버 순서 = 파일 이름 순)
 * - renderLabel(doc, index): 목록 항목 내용
 * - navClassName: 목록에 붙일 클래스 (예: docs-nav--long 좁은 화면에서 높이 제한)
 * - renderFooter(docs, index): 본문 아래에 붙일 내용 (예: 이전/다음 문서). docs 는 정렬된 목록
 */
function DocsView({ section, dir, docSlug, docPath, sort, renderLabel = defaultLabel, navLabel = '문서', navClassName = '', renderFooter, emptyMessage }) {
  const list = useDocList(section, dir);
  const docs = sort ? sort(list.data ?? []) : (list.data ?? []);
  const index = docSlug ? docs.findIndex((d) => d.slug === docSlug) : 0;
  const current = docs[index];
  const doc = useDoc(section, dir, current?.slug);

  // 목차는 지금 보이는 문서의 것만 쓴다 (문서를 바꾼 직후 이전 문서의 목차가 남지 않게)
  const [toc, setToc] = useState({ slug: null, headings: [] });
  const loadedSlug = doc.data?.slug;
  const onHeadings = useCallback((headings) => setToc({ slug: loadedSlug, headings }), [loadedSlug]);
  const headings = toc.slug === current?.slug ? toc.headings : [];
  const [activeHeading, goToHeading] = useActiveHeading(headings);

  if (list.loading) return <p className="docs-status">문서를 불러오는 중입니다…</p>;
  if (list.error) return <section className="placeholder-card placeholder-card--static">{list.error.message}</section>;
  if (docs.length === 0) {
    return <section className="placeholder-card placeholder-card--static">{emptyMessage}</section>;
  }

  return (
    <div className="docs">
      <nav className={`docs-nav ${navClassName}`.trim()} aria-label={`${navLabel} 목록`}>
        <p className="docs-side__label">{navLabel}</p>
        {docs.map((d, i) => (
          <Link key={d.slug} to={docPath(d.slug)} aria-current={d === current ? 'page' : undefined}>
            {renderLabel(d, i)}
          </Link>
        ))}
      </nav>

      <div className="docs-main">
        {/* 좁은 화면에서만 보이는 목차 버튼 (넓은 화면은 오른쪽 목차) */}
        <DocTocSheet headings={headings} active={activeHeading} onSelect={goToHeading} />
        <article className="docs-article">
          {!current && <p className="docs-status">문서를 찾을 수 없습니다. 문서 목록에서 다시 고르세요.</p>}
          {current && doc.loading && <p className="docs-status">문서를 불러오는 중입니다…</p>}
          {current && doc.error && <p className="docs-status">{doc.error.message}</p>}
          {doc.data && (
            <Suspense fallback={<p className="docs-status">문서를 표시하는 중…</p>}>
              <MarkdownDoc markdown={doc.data.markdown} onHeadings={onHeadings} />
            </Suspense>
          )}
        </article>
        {current && renderFooter?.(docs, index)}
      </div>

      <aside className="docs-toc-col">
        <DocToc headings={headings} active={activeHeading} onSelect={goToHeading} />
      </aside>
    </div>
  );
}

export default DocsView;
