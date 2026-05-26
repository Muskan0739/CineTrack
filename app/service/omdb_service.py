import httpx
import os
from dotenv import load_dotenv

load_dotenv()

OMDB_API_KEY = os.getenv("OMDB_API_KEY")
OMDB_BASE_URL = "https://www.omdbapi.com/"


async def search_movies(movie_name: str):
    """Search for movies by name"""
    
    # Check if OMDB API key present in env file
    if not OMDB_API_KEY:
        raise Exception("OMDB API key not found in env file")
    
    print(f"🔍 Searching for: {movie_name}")  # Debug log
    
    async with httpx.AsyncClient() as client:
        # GET REQUEST TO OMDB API
        response = await client.get(
            OMDB_BASE_URL,
            params={
                "apikey": OMDB_API_KEY,  # ✅ Correct parameter name
                "s": movie_name, 
            }
        )

        # Parse JSON response
        data = response.json()
        print(f"📡 OMDB Response: {data.get('Response')}, Total: {data.get('totalResults', 0)}")
        
        if data.get("Response") == "False":
            return {
                "success": False,
                "error": data.get("Error", "Movie not found"),
                "movies": []  # ✅ Return empty array on error
            }
        
        # Return search result
        return {
            "success": True,
            "movies": data.get("Search", [])
        }


async def get_movie_details(imdb_id: str):
    """Get detailed movie information"""
    
    if not OMDB_API_KEY:
        raise Exception("OMDB_API_KEY not found in .env file")
    
    print(f"🎬 Getting details for: {imdb_id}")  # Debug log
     
    async with httpx.AsyncClient() as client:
        response = await client.get(
            OMDB_BASE_URL,
            params={
                "apikey": OMDB_API_KEY,  # ✅ FIXED: Changed from "api_key" to "apikey"
                "i": imdb_id,
                "plot": "full"  # ✅ ADDED: Get full plot description
            }
        )

        data = response.json()
        print(f"📡 Movie Details: {data.get('Title', 'Unknown')}")
        
        if data.get("Response") == "False":
            return {
                "success": False,
                "error": data.get("Error", "Movie not found")
            }
        
        # Extract the data needed into a dictionary
        movie_details = {
            "success": True,
            "imdb_id": data.get("imdbID"),
            "name": data.get("Title"),
            "genre": data.get("Genre"),
            "country": data.get("Country"),
            "year": data.get("Year"),
            "actors": data.get("Actors"),
            "imdb_rating": data.get("imdbRating"),
            "runtime": data.get("Runtime"),
            "poster": data.get("Poster"),  # ✅ ADDED: Include poster image
            "plot": data.get("Plot"),
            "director": data.get("Director"),
        }
        
        return movie_details