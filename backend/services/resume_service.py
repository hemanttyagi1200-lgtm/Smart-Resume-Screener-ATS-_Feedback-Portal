
# from backend.services.pdf_extractor import extract_text_from_pdf
# from backend.services.text_cleaner import clean_text

# from backend.services.nlp_service import (
#     analyze_skills,
#     analyze_experience,
#     analyze_education,
#     calculate_role_similarity
# )

# from backend.services.prediction_service import predict_ats_score


# def process_resume(pdf_path, job_description):

#     # Step 1: Extract resume text
#     resume_text = extract_text_from_pdf(pdf_path)

#     # Step 2: Clean resume and job description
#     cleaned_resume = clean_text(resume_text)
#     cleaned_jd = clean_text(job_description)

#     # Step 3: Analyze skills
#     skills_result = analyze_skills(
#         cleaned_resume,
#         cleaned_jd
#     )

#     # Step 4: Analyze experience
#     experience_result = analyze_experience(
#         cleaned_resume,
#         cleaned_jd
#     )

#     # Step 5: Analyze education
#     education_result = analyze_education(
#         cleaned_resume,
#         cleaned_jd
#     )

#     # Step 6: Calculate role similarity
#     role_similarity = calculate_role_similarity(
#         cleaned_resume,
#         cleaned_jd
#     )

#     # Step 7: Predict ATS score using ML model
#     ats_score = predict_ats_score(
#         experience_match=experience_result["experience_match"],
#         role_similarity=role_similarity,
#         education_fit_score=education_result["education_fit_score"]
#     )

#     # Step 8: Combine all results
#     results = {
#         "ats_score": ats_score,
#         "skills": skills_result,
#         "experience": experience_result,
#         "education": education_result,
#         "role_similarity": role_similarity
#     }

#     return results





from backend.services.pdf_extractor import extract_text_from_pdf
from backend.services.text_cleaner import clean_text

from backend.services.nlp_service import (
    analyze_skills,
    analyze_experience,
    analyze_education,
    calculate_role_similarity
)

from backend.services.prediction_service import predict_ats_score

from backend.services.recommendation_service import generate_recommendations


def process_resume(pdf_path, job_description):

    # Step 1: Extract resume text
    resume_text = extract_text_from_pdf(pdf_path)

    # Step 2: Clean resume and job description
    cleaned_resume = clean_text(resume_text)
    cleaned_jd = clean_text(job_description)

    # Step 3: Analyze skills
    skills_result = analyze_skills(
        cleaned_resume,
        cleaned_jd
    )

    # Step 4: Analyze experience
    experience_result = analyze_experience(
        cleaned_resume,
        cleaned_jd
    )

    # Step 5: Analyze education
    education_result = analyze_education(
        cleaned_resume,
        cleaned_jd
    )

    # Step 6: Calculate role similarity
    role_similarity = calculate_role_similarity(
        cleaned_resume,
        cleaned_jd
    )

    # Step 7: Predict ATS score using ML model
    ats_score = predict_ats_score(
        experience_match=experience_result["experience_match"],
        role_similarity=role_similarity,
        education_fit_score=education_result["education_fit_score"]
    )

    # Step 8: Combine all results
    results = {
        "ats_score": ats_score,
        "skills": skills_result,
        "experience": experience_result,
        "education": education_result,
        "role_similarity": role_similarity
    }

    # Step 9: Generate resume improvement recommendations
    results["recommendations"] = generate_recommendations(results)

    return results

