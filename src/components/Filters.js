import React from "react";

const LANGS = ["all", "JavaScript", "TypeScript", "Python", "Java", "Go"];

export default function Filters({ sort, setSort, language, setLanguage, onRefresh }) {
  return (
    <div className="filters">
      <label>
        Sort:
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="btn">
          <option value="stars">Most Stars</option>
          <option value="updated">Recently Updated</option>
        </select>
      </label>

      <label>
        Language:
        <select value={language} onChange={(e) => setLanguage(e.target.value)} className="btn">
          {LANGS.map((l) => (
            <option key={l} value={l === "all" ? "all" : l}>
              {l}
            </option>
          ))}
        </select>
      </label>

      <button onClick={onRefresh} className="btn">Refresh</button>
    </div>
  );
}
