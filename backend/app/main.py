from fastapi import FastAPI
from pydantic import BaseModel
from services.ollama_service import ask_model
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins="*",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers="*"
)


class Question(BaseModel):
    prompt: str


@app.post("/ask")
def ask_ai(question: Question):
    response = ask_model(question.prompt)
    return { "response": response }