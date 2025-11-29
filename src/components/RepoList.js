import React from "react";
import RepoItem from "./RepoItem";

export default function RepoList({ repos, loading, onBookmark, bookmarks }) {
  if (loading) return <div>Loading repositories...</div>;
  if (!repos || repos.length === 0) return <div>No repositories found.</div>;

  return (
    <ul className="repo-list">
      {repos.map((r) => (
        <li key={r.id}>
          <RepoItem
            repo={r}
            onBookmark={() => onBookmark(r)}
            bookmarked={bookmarks.some((b) => b.id === r.id)}
          />
        </li>
      ))}
    </ul>
  );
}
