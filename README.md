# 🎬 CineTrack - Movie Watchlist Application

A modern, full-stack movie watchlist application built with **FastAPI** (Python) and **Vanilla JavaScript**. Search for movies, add them to your watchlist, track which ones you've watched, and manage your movie collection.

## ✨ Features

- 🔍 **Search Movies** - Search millions of movies using OMDB API
- 📋 **Manage Watchlist** - Add, view, and delete movies
- ✓ **Track Status** - Mark movies as watched/unwatched
- ⭐ **IMDb Ratings** - Display IMDb ratings for all movies
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🌙 **Dark Mode** - Beautiful dark theme throughout
- ⚡ **Real-time Stats** - Live count of total, watched, and unwatched movies

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Lightweight database
- **httpx** - Async HTTP client for OMDB API
- **Python-dotenv** - Environment variable management

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling (Flexbox, Grid)
- **Vanilla JavaScript** - No dependencies, pure ES6+
- **Fetch API** - HTTP communication

## 📦 Installation

### Prerequisites
- Python 3.8+
- pip (Python package manager)
- An OMDB API key (free tier available)

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cinetrack.git
cd cinetrack
```

2. **Create virtual environment**
```bash
python -m venv venv
```

3. **Activate virtual environment**

**Windows:**
```bash
venv\Scripts\activate
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

4. **Install dependencies**
```bash
pip install -r requirements.txt
```

5. **Get OMDB API Key**
   - Visit: https://www.omdbapi.com/apikey.aspx
   - Sign up for FREE tier
   - Check your email and activate
   - Copy your API key

6. **Create .env file** in the `backend` folder
```bash
OMDB_API_KEY=your_api_key_here
```

7. **Run the backend**
```bash
cd backend
uvicorn app.main:app --reload
```

The backend will start at: `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend folder**
```bash
cd frontend
```

2. **Start a local server**

**Using Python:**
```bash
python -m http.server 8080
```

**Using Node.js (npx):**
```bash
npx http-server -p 8080
```

3. **Open in browser**
```bash
http://localhost:8080/index.html
```

## 🚀 Usage

### Home Page (Search)
1. Enter a movie title in the search bar
2. Press Enter or click Search
3. Click "View Details" to see full information
4. Click "+ Add to Watchlist" to save the movie

### Watchlist Page
1. Click "Watchlist" in the navbar
2. View all your saved movies in a table (desktop) or cards (mobile)
3. **Toggle Watched** - Click button to mark as watched/unwatched
4. **Delete** - Click 🗑️ to remove from watchlist
5. **View Stats** - See total, watched, and unwatched counts

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- [OMDB API](http://www.omdbapi.com/) - Movie data provider
- [FastAPI](https://fastapi.tiangolo.com/) - Web framework
- [SQLAlchemy](https://www.sqlalchemy.org/) - ORM library

---

**Happy movie watching!** 🍿✨
