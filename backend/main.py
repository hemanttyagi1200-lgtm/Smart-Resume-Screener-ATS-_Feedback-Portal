
# from fastapi import FastAPI, UploadFile, File, Form, HTTPException
# from fastapi.staticfiles import StaticFiles

# import os
# import uuid
# from pathlib import Path

# from backend.services.resume_service import process_resume


# # Create FastAPI application
# app = FastAPI(
#     title="Smart Resume Screener & ATS Feedback Portal"
# )


# # Get project folder
# BASE_DIR = Path(__file__).resolve().parent.parent

# # Frontend folder
# FRONTEND_FOLDER = BASE_DIR / "frontend"

# # Upload folder
# UPLOAD_FOLDER = BASE_DIR / "uploads"

# os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# # Home route
# @app.get("/")
# def home():
#     return {
#         "message": "Smart Resume Screener API is running"
#     }


# # Resume screening route
# @app.post("/screen-resume")
# async def screen_resume(
#     resume: UploadFile = File(...),
#     job_description: str = Form(...)
# ):

#     if not job_description.strip():
#         raise HTTPException(
#             status_code=400,
#             detail="Job description cannot be empty"
#         )

#     if not resume.filename.lower().endswith(".pdf"):
#         raise HTTPException(
#             status_code=400,
#             detail="Only PDF files are allowed"
#         )

#     file_content = await resume.read()

#     if len(file_content) > 5 * 1024 * 1024:
#         raise HTTPException(
#             status_code=400,
#             detail="File size must be less than 5 MB"
#         )

#     if not file_content:
#         raise HTTPException(
#             status_code=400,
#             detail="Uploaded file is empty"
#         )

#     file_name = f"{uuid.uuid4()}.pdf"

#     file_path = UPLOAD_FOLDER / file_name

#     with open(file_path, "wb") as file:
#         file.write(file_content)

#     try:

#         results = process_resume(
#             str(file_path),
#             job_description
#         )

#         return results

#     except Exception as e:

#         raise HTTPException(
#             status_code=400,
#             detail=str(e)
#         )

#     finally:

#         if file_path.exists():
#             os.remove(file_path)


# # Serve frontend files
# app.mount(
#     "/frontend",
#     StaticFiles(
#         directory=str(FRONTEND_FOLDER),
#         html=True
#     ),
#     name="frontend"
# )






from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

import os
import uuid
from pathlib import Path

from backend.services.resume_service import process_resume


# Create FastAPI application
app = FastAPI(
    title="Smart Resume Screener & ATS Feedback Portal"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Get project folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Frontend folder
FRONTEND_FOLDER = BASE_DIR / "frontend"

# Upload folder
UPLOAD_FOLDER = BASE_DIR / "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# Home route
@app.get("/")
def home():
    return {
        "message": "Smart Resume Screener API is running"
    }


# Resume screening route
@app.post("/screen-resume")
async def screen_resume(
    resume: UploadFile = File(...),
    job_description: str = Form(...)
):

    if not job_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Job description cannot be empty"
        )

    if not resume.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    file_content = await resume.read()

    if len(file_content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=400,
            detail="File size must be less than 5 MB"
        )

    if not file_content:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty"
        )

    file_name = f"{uuid.uuid4()}.pdf"

    file_path = UPLOAD_FOLDER / file_name

    with open(file_path, "wb") as file:
        file.write(file_content)

    try:

        results = process_resume(
            str(file_path),
            job_description
        )

        return results

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    finally:

        if file_path.exists():
            os.remove(file_path)


# Serve frontend files
app.mount(
    "/frontend",
    StaticFiles(
        directory=str(FRONTEND_FOLDER),
        html=True
    ),
    name="frontend"
)
