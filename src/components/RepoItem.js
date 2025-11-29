import React from "react";

export default function RepoItem({ repo, onBookmark, bookmarked }) {
  return (
    <div className="repo-item">
      <div className="repo-main">
        <a className="repo-name" href={repo.html_url} target="_blank" rel="noreferrer">
          {repo.full_name}
        </a>
        <div className="repo-desc">{repo.description}</div>
        <div className="repo-meta">
          <span>⭐ {repo.stargazers_count}</span>
          <span>🍴 {repo.forks_count}</span>
          {repo.language && <span>🧭 {repo.language}</span>}
          <span>Updated: {new Date(repo.updated_at).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="repo-actions">
        <button className="btn" onClick={onBookmark}>
          {bookmarked ? "Remove" : "Bookmark"}
        </button>
      </div>
    </div>
  );
}
