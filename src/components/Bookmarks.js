import React from "react";

export default function Bookmarks({ bookmarks, onToggleBookmark }) {
  return (
    <div className="bookmarks">
      <h3>Bookmarks ({bookmarks.length})</h3>
      {bookmarks.length === 0 && <div>No bookmarks yet.</div>}
      {bookmarks.map((b) => (
        <div key={b.id} className="bookmark-item">
          <a href={b.html_url} target="_blank" rel="noreferrer">{b.full_name}</a>
          <button className="btn" onClick={() => onToggleBookmark(b)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
