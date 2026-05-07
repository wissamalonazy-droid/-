from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os

app = FastAPI(title="NEXA Tools API")

# Enable CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Tool Schema
class Tool(BaseModel):
    id: str
    name: str
    description: str
    category: str
    is_premium: bool
    link: str

# Sample Tools Data (This can be moved to MongoDB)
tools_db = [
    {"id": "1", "name": "AI Text Enhancer", "description": "Professional Arabic text refiner.", "category": "AI", "is_premium": False, "link": "#"},
    {"id": "2", "name": "Code Vault", "description": "Secure C++ encryption logic.", "category": "Development", "is_premium": True, "link": "#"},
]

@app.get("/api/tools", response_model=List[Tool])
async def get_tools():
    return tools_db

@app.get("/")
async def root():
    return {"message": "NEXA API is running smoothly"}
