
import joblib
from pathlib import Path

# Model file path
MODEL_PATH = Path("backend/models/ats_score_model.pkl")

# Load trained model
model = joblib.load(MODEL_PATH)

# Display model information
print("Model Type:", type(model).__name__)

print("Number of Features:", model.n_features_in_)

print("Feature Names:")

if hasattr(model, "feature_names_in_"):
    for feature in model.feature_names_in_:
        print("-", feature)
else:
    print("Feature names are not available.")
