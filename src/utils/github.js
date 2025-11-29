import axios from "axios";

const BASE = "https://api.github.com";

function getAuthHeaders() {
  const token = process.env.REACT_APP_GITHUB_TOKEN;
  return token ? { Authorization: `token ${token}` } : {};
}

/**
 * Search repositories
 * q: query string (e.g. "react+language:JavaScript")
 * sort: "stars" or "updated"
 */
export async function searchRepos(q, sort = "stars") {
  // encode query param
  const params = new URLSearchParams({
    q,
    sort,
    per_page: "20",
  }).toString();

  const url = `${BASE}/search/repositories?${params}`;

  const resp = await axios.get(url, { headers: getAuthHeaders() });
  return resp.data;
}
