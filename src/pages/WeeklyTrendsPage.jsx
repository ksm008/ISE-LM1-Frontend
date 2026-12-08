import { Link, useParams } from 'react-router';
import DocsView from '../docs/DocsView.jsx';
import { WEEKLY_DIR, WEEKLY_SECTION, sortWeekly, weeklyLabel, weeklyPath } from '../docs/weekly.js';
import './Pages.css';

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
        emptyMessage="아직 올라온 동향 문서가 없습니다. 매주 월요일 오전에 새 문서가 올라옵니다."
      />
    </div>
  );
}

export default WeeklyTrendsPage;
