import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";
import RepoList from "./components/RepoList";
import Bookmarks from "./components/Bookmarks";
import Analytics from "./components/Analytics";
import { searchRepos } from "./utils/github";

function App() {
  const [query, setQuery] = useState("react");
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sort, setSort] = useState("stars"); // stars | updated
  const [language, setLanguage] = useState("all");
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bookmarks") || "[]");
    } catch {
      return [];
    }
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRepos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort, language]);

  async function fetchRepos(q = query) {
    setLoading(true);
    setError(null);
    try {
      const qStr = q ? q : "react";
      const langPart = language && language !== "all" ? `+language:${language}` : "";
      const fullQuery = `${qStr}${langPart}`;
      const data = await searchRepos(fullQuery, sort);
      setRepos(data.items || []);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch repositories. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(q) {
    setQuery(q);
    fetchRepos(q);
  }

  function toggleBookmark(repo) {
    const exists = bookmarks.find((b) => b.id === repo.id);
    let updated;
    if (exists) {
      updated = bookmarks.filter((b) => b.id !== repo.id);
    } else {
      updated = [repo, ...bookmarks];
    }
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  }

  return (
    <div className="app">
      <header className="header">
        <h1>GitHub Repo Explorer</h1>
        <p className="subtitle">Search, filter, bookmark repos — no Tailwind, plain CSS</p>
      </header>

      <main className="main">
        <section className="controls">
          <SearchBar onSearch={handleSearch} initial={query} />
          <Filters
            sort={sort}
            setSort={setSort}
            language={language}
            setLanguage={setLanguage}
            onRefresh={() => fetchRepos()}
          />
        </section>

        <section className="content">
          <div className="left">
            {error && <div className="error">{error}</div>}
            <RepoList
              repos={repos}
              loading={loading}
              onBookmark={toggleBookmark}
              bookmarks={bookmarks}
            />
          </div>

          <aside className="right">
            <Bookmarks bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />
            <Analytics repos={repos} />
          </aside>
        </section>
      </main>

      <footer className="footer">
        <small>Built for internship — uses GitHub REST API</small>
      </footer>
    </div>
  );
}

export default App;
