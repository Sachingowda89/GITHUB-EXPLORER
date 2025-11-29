# 📘 GitHub Repo Explorer
Search • Filter • Bookmark • Analyze GitHub Repositories

A React-based web application that allows users to explore open-source GitHub repositories using the GitHub REST API. Users can search repositories, apply sorting and language filters, bookmark favorites, and view analytics through charts. Built using React.js, Axios, Chart.js, and plain CSS (no Tailwind).

---

## 📌 Features
- 🔍 Search GitHub repositories by keyword  
- ⭐ Sort by Most Stars / 🔄 Recently Updated  
- 🧹 Filter by programming language  
- 📌 Bookmark repositories (saved in localStorage)  
- 📊 Analytics dashboard using Chart.js  
- 💡 Responsive UI without Tailwind  

---

## 🛠️ Tech Stack
**Frontend:** React.js, JavaScript (ES6+), Axios, Chart.js, react-chartjs-2, CSS3  
**API:** GitHub REST API

---

## 📂 Project Structure
src/  
├── App.js  
├── App.css  
├── index.js  
├── components/  
│   ├── SearchBar.js  
│   ├── Filters.js  
│   ├── RepoList.js  
│   ├── RepoItem.js  
│   ├── Bookmarks.js  
│   └── Analytics.js  
└── utils/  
    └── github.js  

---

## ⚙️ Installation & Setup
```bash
git clone https://github.com/your-username/github-repo-explorer.git
cd github-repo-explorer
npm install
npm start
