
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List


app = FastAPI(title="CareNest Caregiver Recommendation API")


# Allow communication with the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# 1. SAMPLE CAREGIVER DATA
# ==========================================

caregivers = [
    {
        "id": 1,
        "name": "Anita Sharma",
        "skills": ["elderly care", "dementia care", "bathing", "feeding",
                   "medication assistance", "mobility assistance"],
        "experience_years": 5,
        "patient_types": ["elderly", "dementia"],
        "certifications": ["first aid", "basic nursing"],
        "languages": ["hindi", "bengali"],
        "availability": ["monday", "tuesday", "wednesday", "thursday",
                         "friday", "saturday"],
        "preferred_shift": ["night"],
        "location": "kolkata",
        "special_abilities": ["dementia care", "elderly mobility"]
    },
    {
        "id": 2,
        "name": "Rahul Das",
        "skills": ["elderly care", "feeding", "bathing",
                   "mobility assistance", "companionship"],
        "experience_years": 3,
        "patient_types": ["elderly"],
        "certifications": ["first aid"],
        "languages": ["bengali", "hindi", "english"],
        "availability": ["monday", "tuesday", "wednesday",
                         "thursday", "friday"],
        "preferred_shift": ["morning", "afternoon"],
        "location": "kolkata",
        "special_abilities": ["elderly mobility"]
    },
    {
        "id": 3,
        "name": "Priya Singh",
        "skills": ["post surgery care", "medication assistance",
                   "wound care", "feeding", "mobility assistance"],
        "experience_years": 6,
        "patient_types": ["post surgery", "adult"],
        "certifications": ["first aid", "basic nursing", "patient care"],
        "languages": ["hindi", "english"],
        "availability": ["monday", "tuesday", "wednesday", "thursday",
                         "friday", "saturday", "sunday"],
        "preferred_shift": ["morning", "afternoon", "night"],
        "location": "kolkata",
        "special_abilities": ["wound care", "post surgery care"]
    },
    {
        "id": 4,
        "name": "Suman Roy",
        "skills": ["elderly care", "dementia care",
                   "feeding", "companionship"],
        "experience_years": 2,
        "patient_types": ["elderly", "dementia"],
        "certifications": ["first aid"],
        "languages": ["bengali"],
        "availability": ["saturday", "sunday"],
        "preferred_shift": ["night"],
        "location": "howrah",
        "special_abilities": ["dementia care"]
    },
    {
        "id": 5,
        "name": "Meena Kumari",
        "skills": ["elderly care", "diabetic care", "feeding",
                   "medication assistance", "bathing"],
        "experience_years": 7,
        "patient_types": ["elderly", "diabetic"],
        "certifications": ["first aid", "patient care"],
        "languages": ["hindi", "english"],
        "availability": ["monday", "tuesday", "wednesday",
                         "thursday", "friday", "saturday"],
        "preferred_shift": ["night", "afternoon"],
        "location": "kolkata",
        "special_abilities": ["diabetic care", "elderly care"]
    }
]


# ==========================================
# 2. WEIGHT CONFIGURATION
# ==========================================

WEIGHTS = {
    "skills": 40,
    "experience": 20,
    "availability": 15,
    "shift": 10,
    "language": 10,
    "certification": 5
}


# ==========================================
# 3. SCORING FUNCTIONS
# ==========================================

def calculate_skill_score(caregiver, client):
    caregiver_skills = set(caregiver["skills"])
    required_skills = set(client.required_skills)

    matched = caregiver_skills.intersection(required_skills)

    if len(required_skills) == 0:
        return 0, []

    percentage = (len(matched) / len(required_skills)) * 100

    return percentage, list(matched)


def calculate_experience_score(caregiver, client):
    caregiver_experience = caregiver["experience_years"]
    required_experience = client.minimum_experience

    if required_experience <= 0:
        return 100

    if caregiver_experience >= required_experience:
        return 100

    return (caregiver_experience / required_experience) * 100


def calculate_availability_score(caregiver, client):
    caregiver_days = set(caregiver["availability"])
    required_days = set(client.required_days)

    matched_days = caregiver_days.intersection(required_days)

    if len(required_days) == 0:
        return 0

    return (len(matched_days) / len(required_days)) * 100


def calculate_shift_score(caregiver, client):
    if client.required_shift in caregiver["preferred_shift"]:
        return 100

    return 0


def calculate_language_score(caregiver, client):
    caregiver_languages = set(caregiver["languages"])
    required_languages = set(client.preferred_languages)

    matched = caregiver_languages.intersection(required_languages)

    if len(required_languages) == 0:
        return 0

    return (len(matched) / len(required_languages)) * 100


def calculate_certification_score(caregiver, client):
    caregiver_certifications = set(caregiver["certifications"])
    required_certifications = set(client.required_certifications)

    matched = caregiver_certifications.intersection(
        required_certifications
    )

    if len(required_certifications) == 0:
        return 0

    return (len(matched) / len(required_certifications)) * 100


# ==========================================
# 4. FINAL WEIGHTED MATCHING FUNCTION
# ==========================================

def calculate_match(caregiver, client):

    skill_score, matched_skills = calculate_skill_score(
        caregiver, client
    )

    experience_score = calculate_experience_score(
        caregiver, client
    )

    availability_score = calculate_availability_score(
        caregiver, client
    )

    shift_score = calculate_shift_score(
        caregiver, client
    )

    language_score = calculate_language_score(
        caregiver, client
    )

    certification_score = calculate_certification_score(
        caregiver, client
    )

    final_score = (
        skill_score * WEIGHTS["skills"] / 100
        + experience_score * WEIGHTS["experience"] / 100
        + availability_score * WEIGHTS["availability"] / 100
        + shift_score * WEIGHTS["shift"] / 100
        + language_score * WEIGHTS["language"] / 100
        + certification_score * WEIGHTS["certification"] / 100
    )

    return {
        "caregiver": caregiver,
        "final_score": round(final_score, 2),
        "skill_score": round(skill_score, 2),
        "experience_score": round(experience_score, 2),
        "availability_score": round(availability_score, 2),
        "shift_score": round(shift_score, 2),
        "language_score": round(language_score, 2),
        "certification_score": round(certification_score, 2),
        "matched_skills": matched_skills
    }


# ==========================================
# 5. CLIENT REQUEST INPUT
# ==========================================

class ClientRequest(BaseModel):
    required_skills: List[str] = []
    minimum_experience: int = 0
    required_certifications: List[str] = []
    preferred_languages: List[str] = []
    required_days: List[str] = []
    required_shift: str = ""


# ==========================================
# 6. RECOMMENDATION API
# ==========================================

@app.get("/")
def home():
    return {
        "message": "CareNest Caregiver Recommendation API is running"
    }


@app.post("/recommend")
def recommend_caregivers(client: ClientRequest):

    results = []

    for caregiver in caregivers:
        result = calculate_match(caregiver, client)
        results.append(result)

    results.sort(
        key=lambda x: x["final_score"],
        reverse=True
    )

    recommendations = []

    for rank, result in enumerate(results, start=1):

        caregiver = result["caregiver"]

        recommendations.append({
            "rank": rank,
            "caregiver_id": caregiver["id"],
            "name": caregiver["name"],
            "experience_years": caregiver["experience_years"],
            "skills": caregiver["skills"],
            "languages": caregiver["languages"],
            "certifications": caregiver["certifications"],
            "availability": caregiver["availability"],
            "preferred_shift": caregiver["preferred_shift"],
            "location": caregiver["location"],
            "final_score": result["final_score"],
            "skill_score": result["skill_score"],
            "experience_score": result["experience_score"],
            "availability_score": result["availability_score"],
            "shift_score": result["shift_score"],
            "language_score": result["language_score"],
            "certification_score": result["certification_score"],
            "matched_skills": result["matched_skills"]
        })

    return {
        "message": "Caregiver recommendations generated successfully",
        "total_caregivers": len(recommendations),
        "recommendations": recommendations
    }
