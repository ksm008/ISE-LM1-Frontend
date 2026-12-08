import { Link, useParams } from 'react-router';
import DocsView from '../docs/DocsView.jsx';
import { WEEKLY_DIR, WEEKLY_SECTION, sortWeekly, weeklyLabel, weeklyPath } from '../docs/weekly.js';
import './Pages.css';

function IssueLabel({ slug }) {
  const { date, issue } = weeklyLabel(slug);
  return `${date} · ${issue}`;
}

// 본문 아래 이전/다음 문서. 목록이 최신순이라 이전(지난주) = 아래 칸, 다음(그다음 주) = 위 칸
function WeeklyPager({ docs, index }) {
  const prev = docs[index + 1];
  const next = docs[index - 1];
  if (!prev && !next) return null;
  // 문서 맨 아래에서 누르므로 새 문서는 맨 위부터 보이게 한다
  const toTop = () => window.scrollTo({ top: 0 });
  return (
    <nav className="pager docs-pager" aria-label="문서 이동">
      {prev ? (
        <Link to={`${weeklyPath}/${prev.slug}`} className="pager__link" onClick={toTop}>
          <small>이전 문서</small>
          <IssueLabel slug={prev.slug} />
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link to={`${weeklyPath}/${next.slug}`} className="pager__link pager__link--next" onClick={toTop}>
          <small>다음 문서</small>
          <IssueLabel slug={next.slug} />
        </Link>
      )}
    </nav>
  );
}

// 주간 보안 동향: 매주 월요일 새 문서가 올라온다. 주소는 /weekly[/{YYYY-MM-DD-N}] (문서를 빼면 가장 최근 문서)
function WeeklyTrendsPage() {
  const { docSlug } = useParams();

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="현재 위치">
        <Link to="/">홈</Link>
        <span aria-hidden="true">/</span>
        <span>주간 보안 동향</span>
      </nav>

      <header className="topic-header">
        <h1>주간 보안 동향</h1>
        <p>매주 월요일 최신 보안 기술과 위협 동향을 정리해 올립니다.</p>
      </header>

      <DocsView
        section={WEEKLY_SECTION}
        dir={WEEKLY_DIR}
        docSlug={docSlug}
        docPath={(slug) => `${weeklyPath}/${slug}`}
        sort={sortWeekly}
        navLabel="발행일"
        navClassName="docs-nav--long"
        renderLabel={(d) => {
          const { date, issue } = weeklyLabel(d.slug);
          return (
            <>
              <span className="docs-nav__date">{date}</span>
              <span className="docs-nav__issue">{issue}</span>
            </>
          );
        }}
        renderFooter={(docs, index) => <WeeklyPager docs={docs} index={index} />}
        emptyMessage="아직 올라온 동향 문서가 없습니다. 매주 월요일 오전에 새 문서가 올라옵니다."
      />
    </div>
  );
}

export default WeeklyTrendsPage;
