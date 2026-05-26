from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from app.router.movies import router

app= FastAPI()


app.mount("/static", StaticFiles(directory="app/static"), name="static")

#adding router apis

app.include_router(router)
