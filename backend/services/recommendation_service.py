
def generate_recommendations(results):

    recommendations = []

    skills = results.get("skills", {})
    experience = results.get("experience", {})
    education = results.get("education", {})

    # Get skill information
    matched_skills = skills.get("matched_skills", [])
    missing_skills = skills.get("missing_skills", [])
    required_skills = skills.get("required_skills", [])

    # 1. Skills improvement
    if missing_skills:

        recommendations.append({
            "title": "Improve Your Technical Skills",
            "priority": "High",
            "suggestion": (
                "The following job-related skills are missing: "
                + ", ".join(missing_skills)
                + ". Learn these skills and include them in your "
                "resume when you have relevant knowledge or experience."
            )
        })

    elif not required_skills:

        recommendations.append({
            "title": "Review Job Description Skills",
            "priority": "Medium",
            "suggestion": (
                "No required skills were extracted from the job "
                "description. Check the job description and make "
                "sure relevant technical skills are identified."
            )
        })

    else:

        recommendations.append({
            "title": "Maintain Your Skills",
            "priority": "Low",
            "suggestion": (
                "Your resume contains the identified required skills. "
                "Highlight these skills through relevant projects "
                "and practical experience."
            )
        })

    # 2. Experience improvement
    if experience.get("experience_match") == 0:

        recommendations.append({
            "title": "Improve Your Experience Section",
            "priority": "High",
            "suggestion": (
                "Highlight relevant internships, academic projects, "
                "training and practical experience that demonstrate "
                "your abilities."
            )
        })

    else:

        recommendations.append({
            "title": "Highlight Your Experience",
            "priority": "Low",
            "suggestion": (
                "Clearly describe your responsibilities and "
                "achievements in your experience section."
            )
        })

    # 3. Education improvement
    if education.get("education_fit_score") == 0:

        recommendations.append({
            "title": "Improve Education Details",
            "priority": "Medium",
            "suggestion": (
                "Clearly mention your degree, specialization, "
                "institution and relevant academic qualifications."
            )
        })

    # 4. Role similarity improvement
    role_similarity = float(results.get("role_similarity", 0))

    if role_similarity <= 1:
        role_similarity = role_similarity * 100

    if role_similarity < 50:

        recommendations.append({
            "title": "Improve Job Description Relevance",
            "priority": "High",
            "suggestion": (
                "Align your resume with the target job role. "
                "Highlight relevant skills, projects and experience. "
                "Use job-related keywords naturally and accurately."
            )
        })

    else:

        recommendations.append({
            "title": "Improve Role Relevance Further",
            "priority": "Low",
            "suggestion": (
                "Your resume has some relevance to the target role. "
                "Make your relevant projects and technical experience "
                "more visible."
            )
        })

    # 5. Project section recommendation
    recommendations.append({
        "title": "Strengthen Your Project Section",
        "priority": "Medium",
        "suggestion": (
            "Include relevant projects with their objectives, "
            "technologies used, your contribution and outcomes."
        )
    })

    return recommendations
