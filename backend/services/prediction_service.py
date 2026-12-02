
import joblib
import pandas as pd
from pathlib import Path


# Get backend folder path
BASE_DIR = Path(__file__).resolve().parent.parent

# Model file path
MODEL_PATH = BASE_DIR / "models" / "ats_score_model.pkl"


# Load trained model
model = joblib.load(MODEL_PATH)


def predict_ats_score(
    experience_match,
    role_similarity,
    education_fit_score
):

    # Prepare input features
    input_data = pd.DataFrame([{
        "experience_match": experience_match,
        "role_similarity": role_similarity,
        "education_fit_score": education_fit_score
    }])

    # Predict ATS score
    prediction = model.predict(input_data)

    # Keep score between 0 and 100
    score = max(0, min(100, float(prediction[0])))

    return round(score, 2)
