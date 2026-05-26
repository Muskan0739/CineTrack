from fastapi import APIRouter, Request, HTTPException, Query
from fastapi.templating import Jinja2Templates
from app.service import omdb_service
router = APIRouter()

templates= Jinja2Templates(directory="app/template")

@router.get("/")
def home(request:Request):
    return templates.TemplateResponse(
    request=request,      
    name="index.html"
         
)

@router.get("/api/search")
async def search_movies(q: str = Query(..., min_length=1, description="Movie name to search")):

    try:
        # Call OMDB service
        result = await omdb_service.search_movies(q)
        
        # Return result (already has success: true/false format)
        return result
        
    except Exception as e:
        print(f"Search error: {str(e)}")  # Debug log
        raise HTTPException(status_code=500, detail=str(e))

#GET API for getting movie details

@router.get("/api/movie/{imdb_id}")
async def get_movie_details(imdb_id: str):
   
    try:
        # Call OMDB service
        result = await omdb_service.get_movie_details(imdb_id)
        
        # Return result
        return result
        
    except Exception as e:
        print(f"Get movie details error: {str(e)}")  # Debug log
        raise HTTPException(status_code=500, detail=str(e))