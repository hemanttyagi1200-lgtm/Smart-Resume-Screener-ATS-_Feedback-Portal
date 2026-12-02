
import re

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


# -------------------------------
# 1. SKILL EXTRACTION
# -------------------------------

SKILLS = [
    "python",
    "java",
    "sql",
    "machine learning",
    "deep learning",
    "html",
    "css",
    "javascript",
    "react",
    "fastapi",
    "data analysis",
    "communication",
    "excel",
    "power bi"
]


def extract_skills(text):

    text = text.lower()
    found_skills = []

    for skill in SKILLS:

        pattern = r"\b" + re.escape(skill) + r"\b"

        if re.search(pattern, text):
            found_skills.append(skill)

    return found_skills


def analyze_skills(resume_text, job_description):

    resume_skills = extract_skills(resume_text)
    required_skills = extract_skills(job_description)

    matched_skills = []
    missing_skills = []

    for skill in required_skills:

        if skill in resume_skills:
            matched_skills.append(skill)
        else:
            missing_skills.append(skill)

    return {
        "resume_skills": resume_skills,
        "required_skills": required_skills,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills
    }


# -------------------------------
# 2. EXPERIENCE ANALYSIS
# -------------------------------

def extract_experience(text):

    text = text.lower()

    pattern = r'(\d+)\+?\s*(?:years|year|yrs|yr)'
    matches = re.findall(pattern, text)

    if matches:
        return max(int(year) for year in matches)

    return 0


def analyze_experience(resume_text, job_description):

    resume_experience = extract_experience(resume_text)
    required_experience = extract_experience(job_description)

    if resume_experience >= required_experience:
        experience_match = 1
    else:
        experience_match = 0

    return {
        "resume_experience": resume_experience,
        "required_experience": required_experience,
        "experience_match": experience_match
    }


# -------------------------------
# 3. EDUCATION ANALYSIS
# -------------------------------

EDUCATION_LEVELS = {
    "phd": ["phd", "doctorate"],
    "masters": ["m.tech", "mca", "mba", "m.sc", "master"],
    "bachelors": ["b.tech", "b.e", "bca", "b.sc", "bachelor"],
    "diploma": ["diploma"]
}


def extract_education(text):

    text = text.lower()

    for level, keywords in EDUCATION_LEVELS.items():

        for keyword in keywords:

            if keyword in text:
                return level

    return "unknown"


def analyze_education(resume_text, job_description):

    resume_education = extract_education(resume_text)
    required_education = extract_education(job_description)

    if required_education == "unknown":
        education_fit_score = 1

    elif resume_education == required_education:
        education_fit_score = 1

    else:
        education_fit_score = 0

    return {
        "resume_education": resume_education,
        "required_education": required_education,
        "education_fit_score": education_fit_score
    }


# -------------------------------
# 4. ROLE SIMILARITY
# -------------------------------

def calculate_role_similarity(resume_text, job_description):

    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform([
        resume_text,
        job_description
    ])

    similarity = cosine_similarity(
        vectors[0:1],
        vectors[1:2]
    )[0][0]

    return round(float(similarity), 4)
