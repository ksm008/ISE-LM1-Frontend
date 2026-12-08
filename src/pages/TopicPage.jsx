import { Link, useParams } from 'react-router';
import { isecTopics, topicDocsDir, topicPath } from '../data/curriculum.js';
import DocsView from '../docs/DocsView.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import './Pages.css';

// 항목의 학습 문서: 백엔드 docs/isec/{번호-topicId}/*.md (topicDocsDir). 주소는 /isec/{topicId}[/{문서}] (문서를 빼면 첫 문서)
function TopicDocs({ topicId, docSlug }) {
  return (
    <DocsView
      section="isec"
      dir={topicDocsDir(topicId)}
      docSlug={docSlug}
      docPath={(slug) => docPath(topicId, slug)}
      emptyMessage="학습 콘텐츠를 준비하고 있습니다."
    />
  );
}

function docPath(topicId, slug) {
  return `${topicPath(topicId)}/${slug}`;
}

function TopicPage() {
  const { topicId, docSlug } = useParams();
  const index = isecTopics.findIndex((t) => t.id === topicId);

  if (index === -1) return <NotFoundPage />;

  const topic = isecTopics[index];
  const prev = isecTopics[index - 1];
  const next = isecTopics[index + 1];

  return (
    <div className="page">
      <nav className="breadcrumb" aria-label="현재 위치">
        <Link to="/">홈</Link>
        <span aria-hidden="true">/</span>
        <span>정보보안기사</span>
      </nav>

      <header className="topic-header">
        <h1>{topic.title}</h1>
        <p>{topic.summary}</p>
      </header>

      <TopicDocs key={topicId} topicId={topicId} docSlug={docSlug} />

      <nav className="pager" aria-label="항목 이동">
        {prev ? (
          <Link to={topicPath(prev.id)} className="pager__link">
            <small>이전 항목</small>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={topicPath(next.id)} className="pager__link pager__link--next">
            <small>다음 항목</small>
            {next.title}
          </Link>
        )}
      </nav>
    </div>
  );
}

export default TopicPage;
