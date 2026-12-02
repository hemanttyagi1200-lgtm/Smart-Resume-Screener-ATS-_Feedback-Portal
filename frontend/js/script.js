
// // // ==========================================
// // // 1. GET HTML ELEMENTS
// // // ==========================================

// // const resumeForm = document.getElementById("resumeForm");
// // const statusMessage = document.getElementById("status");
// // const analyzeBtn = document.getElementById("analyzeBtn");
// // const fileInput = document.getElementById("resume");
// // const resultContent = document.getElementById("resultContent");
// // const resetBtn = document.getElementById("resetBtn");

// // // FastAPI backend URL
// // const API_URL = "http://127.0.0.1:8000/screen-resume";

// // // Store chart objects
// // let skillsChart = null;
// // let scoreChart = null;
// // let requiredSkillsChart = null;


// // // ==========================================
// // // 2. SHOW SELECTED PDF FILENAME
// // // ==========================================

// // fileInput.addEventListener("change", function () {

// //     const file = fileInput.files[0];

// //     document.getElementById("fileName").textContent =
// //         file ? "Selected file: " + file.name : "";

// // });


// // // ==========================================
// // // 3. HANDLE RESUME FORM SUBMISSION
// // // ==========================================

// // resumeForm.addEventListener("submit", async function (event) {

// //     event.preventDefault();

// //     const resumeFile = fileInput.files[0];

// //     const jobDescription =
// //         document.getElementById("jobDescription").value.trim();

// //     // Validate resume
// //     if (!resumeFile) {
// //         statusMessage.textContent = "Please upload a PDF resume.";
// //         return;
// //     }

// //     if (!resumeFile.name.toLowerCase().endsWith(".pdf")) {
// //         statusMessage.textContent = "Only PDF files are allowed.";
// //         return;
// //     }

// //     // Validate job description
// //     if (!jobDescription) {
// //         statusMessage.textContent = "Please enter a job description.";
// //         return;
// //     }

// //     // Prepare form data
// //     const formData = new FormData();

// //     formData.append("resume", resumeFile);
// //     formData.append("job_description", jobDescription);

// //     try {

// //         statusMessage.textContent = "Analyzing your resume...";

// //         analyzeBtn.disabled = true;
// //         analyzeBtn.textContent = "Analyzing...";

// //         // Send request to FastAPI
// //         const response = await fetch(API_URL, {
// //             method: "POST",
// //             body: formData
// //         });

// //         // Read response only once
// //         const responseText = await response.text();

// //         console.log("API Status:", response.status);
// //         console.log("API Response:", responseText);

// //         // Check empty response
// //         if (!responseText.trim()) {
// //             throw new Error(
// //                 "Backend returned an empty response. Please check FastAPI."
// //             );
// //         }

// //         // Convert response into JSON
// //         let results;

// //         try {

// //             results = JSON.parse(responseText);

// //         } catch (jsonError) {

// //             throw new Error(
// //                 "Invalid JSON response received from backend."
// //             );

// //         }

// //         // Check API response status
// //         if (!response.ok) {

// //             throw new Error(
// //                 results.detail || "Resume analysis failed."
// //             );

// //         }

// //         // Validate important response fields
// //         if (
// //             results.ats_score === undefined ||
// //             !results.skills ||
// //             !results.experience ||
// //             !results.education
// //         ) {

// //             throw new Error(
// //                 "Backend response is missing required result fields."
// //             );

// //         }

// //         // Display results
// //         displayResults(results);

// //         statusMessage.textContent =
// //             "Resume analysis completed successfully!";

// //     }

// //     catch (error) {

// //         console.error("Resume Screening Error:", error);

// //         statusMessage.textContent =
// //             "Error: " + error.message;

// //     }

// //     finally {

// //         analyzeBtn.disabled = false;
// //         analyzeBtn.textContent = "Analyze Resume";

// //     }

// // });


// // // ==========================================
// // // 4. DISPLAY ANALYSIS RESULTS
// // // ==========================================

// // function displayResults(results) {

// //     const skills = results.skills;
// //     const experience = results.experience;
// //     const education = results.education;

// //     // Show dashboard sections
// //     document.getElementById("scoreSection").hidden = false;
// //     document.getElementById("summaryCards").hidden = false;
// //     document.getElementById("detailsSection").hidden = false;
// //     document.getElementById("chartsSection").hidden = false;

// //     resetBtn.hidden = false;

// //     resultContent.innerHTML = "";

// //     // ATS Compatibility Score
// //     const score = Number(results.ats_score);

// //     document.getElementById("atsScore").textContent =
// //         score.toFixed(2) + "%";

// //     // Animate progress bar
// //     const progress = document.getElementById("scoreProgress");

// //     progress.style.width = "0%";

// //     setTimeout(function () {

// //         progress.style.width =
// //             Math.max(0, Math.min(100, score)) + "%";

// //     }, 100);


// //     // Summary Cards
// //     document.getElementById("matchedCount").textContent =
// //         skills.matched_skills.length;

// //     document.getElementById("missingCount").textContent =
// //         skills.missing_skills.length;

// //     document.getElementById("experienceValue").textContent =
// //         experience.experience_match ? "Matched" : "Not Matched";

// //     document.getElementById("educationValue").textContent =
// //         education.education_fit_score ? "Matched" : "Not Matched";


// //     // Detailed Skills Analysis
// //     document.getElementById("matchedSkills").textContent =
// //         skills.matched_skills.join(", ") || "None";

// //     document.getElementById("missingSkills").textContent =
// //         skills.missing_skills.join(", ") || "None";


// //     // Experience Details
// //     document.getElementById("experienceDetails").textContent =
// //         "Resume Experience: " +
// //         experience.resume_experience +
// //         " years | Required Experience: " +
// //         experience.required_experience +
// //         " years";


// //     // Education Details
// //     document.getElementById("educationDetails").textContent =
// //         "Resume Education: " +
// //         education.resume_education +
// //         " | Required Education: " +
// //         education.required_education;


// //     // Role Similarity
// //     document.getElementById("roleSimilarity").textContent =
// //         (Number(results.role_similarity || 0) * 100).toFixed(2) + "%";


// //     // Generate three graphs
// //     createSkillsChart(skills);
// //     createScoreChart(results);
// //     createRequiredSkillsChart(skills);

// // }


// // // ==========================================
// // // 5. DESTROY OLD CHARTS
// // // ==========================================

// // function destroyCharts() {

// //     if (skillsChart) {
// //         skillsChart.destroy();
// //         skillsChart = null;
// //     }

// //     if (scoreChart) {
// //         scoreChart.destroy();
// //         scoreChart = null;
// //     }

// //     if (requiredSkillsChart) {
// //         requiredSkillsChart.destroy();
// //         requiredSkillsChart = null;
// //     }

// // }


// // // ==========================================
// // // 6. GRAPH 1: SKILLS COVERAGE
// // // ==========================================

// // function createSkillsChart(skills) {

// //     if (typeof Chart === "undefined") {

// //         statusMessage.textContent =
// //             "Charts could not load. Check Chart.js.";

// //         return;
// //     }

// //     if (skillsChart) {
// //         skillsChart.destroy();
// //     }

// //     skillsChart = new Chart(
// //         document.getElementById("skillsChart"),
// //         {

// //             type: "doughnut",

// //             data: {

// //                 labels: [
// //                     "Matched Skills",
// //                     "Missing Skills"
// //                 ],

// //                 datasets: [{

// //                     data: [
// //                         skills.matched_skills.length,
// //                         skills.missing_skills.length
// //                     ],

// //                     backgroundColor: [
// //                         "#20a67a",
// //                         "#ef6464"
// //                     ],

// //                     borderWidth: 2

// //                 }]

// //             },

// //             options: {

// //                 responsive: true,
// //                 maintainAspectRatio: true,

// //                 plugins: {

// //                     legend: {
// //                         position: "bottom"
// //                     },

// //                     tooltip: {
// //                         enabled: true
// //                     }

// //                 }

// //             }

// //         }
// //     );

// // }


// // // ==========================================
// // // 7. GRAPH 2: SCREENING SCORE COMPARISON
// // // ==========================================

// // function createScoreChart(results) {

// //     if (typeof Chart === "undefined") return;

// //     if (scoreChart) {
// //         scoreChart.destroy();
// //     }

// //     const experienceScore =
// //         Number(results.experience.experience_match) * 100;

// //     const educationScore =
// //         Number(results.education.education_fit_score) * 100;

// //     const roleScore =
// //         Number(results.role_similarity || 0) * 100;

// //     scoreChart = new Chart(
// //         document.getElementById("scoreChart"),
// //         {

// //             type: "bar",

// //             data: {

// //                 labels: [
// //                     "ATS Score",
// //                     "Role Similarity",
// //                     "Experience Match",
// //                     "Education Match"
// //                 ],

// //                 datasets: [{

// //                     label: "Score (%)",

// //                     data: [
// //                         Number(results.ats_score),
// //                         roleScore,
// //                         experienceScore,
// //                         educationScore
// //                     ],

// //                     backgroundColor: [
// //                         "#3156a3",
// //                         "#6c8ce5",
// //                         "#20a67a",
// //                         "#e5a13b"
// //                     ],

// //                     borderRadius: 7

// //                 }]

// //             },

// //             options: {

// //                 responsive: true,

// //                 scales: {

// //                     y: {

// //                         beginAtZero: true,
// //                         max: 100,

// //                         title: {

// //                             display: true,
// //                             text: "Percentage (%)"

// //                         }

// //                     }

// //                 },

// //                 plugins: {

// //                     legend: {
// //                         display: false
// //                     },

// //                     tooltip: {
// //                         enabled: true
// //                     }

// //                 }

// //             }

// //         }
// //     );

// // }


// // // ==========================================
// // // 8. GRAPH 3: REQUIRED SKILLS ANALYSIS
// // // ==========================================

// // function createRequiredSkillsChart(skills) {

// //     if (typeof Chart === "undefined") return;

// //     if (requiredSkillsChart) {
// //         requiredSkillsChart.destroy();
// //     }

// //     const requiredSkills = skills.required_skills || [];

// //     const matchedSkills = skills.matched_skills || [];

// //     const skillValues = requiredSkills.map(function (skill) {

// //         return matchedSkills.includes(skill) ? 1 : 0;

// //     });

// //     const skillColors = skillValues.map(function (value) {

// //         return value === 1 ? "#20a67a" : "#ef6464";

// //     });

// //     requiredSkillsChart = new Chart(
// //         document.getElementById("requiredSkillsChart"),
// //         {

// //             type: "bar",

// //             data: {

// //                 labels: requiredSkills,

// //                 datasets: [{

// //                     label: "Skill Match",

// //                     data: skillValues,

// //                     backgroundColor: skillColors,

// //                     borderRadius: 6

// //                 }]

// //             },

// //             options: {

// //                 indexAxis: "y",
// //                 responsive: true,

// //                 scales: {

// //                     x: {

// //                         min: 0,
// //                         max: 1,

// //                         ticks: {

// //                             stepSize: 1,

// //                             callback: function (value) {

// //                                 return value === 1
// //                                     ? "Matched"
// //                                     : "Missing";

// //                             }

// //                         }

// //                     }

// //                 },

// //                 plugins: {

// //                     legend: {
// //                         display: false
// //                     },

// //                     tooltip: {

// //                         callbacks: {

// //                             label: function (context) {

// //                                 return context.raw === 1
// //                                     ? "Skill Matched"
// //                                     : "Skill Missing";

// //                             }

// //                         }

// //                     }

// //                 }

// //             }

// //         }
// //     );

// // }


// // // ==========================================
// // // 9. RESET FORM AND DASHBOARD
// // // ==========================================

// // resetBtn.addEventListener("click", function () {

// //     // Destroy existing charts
// //     destroyCharts();

// //     // Reset form
// //     resumeForm.reset();

// //     document.getElementById("fileName").textContent = "";

// //     // Hide dashboard sections
// //     document.getElementById("scoreSection").hidden = true;
// //     document.getElementById("summaryCards").hidden = true;
// //     document.getElementById("detailsSection").hidden = true;
// //     document.getElementById("chartsSection").hidden = true;

// //     resetBtn.hidden = true;

// //     resultContent.innerHTML =
// //         "<p>Your analysis results will appear here.</p>";

// //     statusMessage.textContent = "";

// //     document.getElementById("scoreProgress").style.width = "0%";

// // });




// console.log("Smart Resume Screener JavaScript Loaded");

// // API URL
// const API_URL = "http://127.0.0.1:8000/screen-resume";

// // HTML elements
// const resumeForm = document.getElementById("resumeForm");
// const fileInput = document.getElementById("resume");
// const jobDescription = document.getElementById("jobDescription");

// const analyzeBtn = document.getElementById("analyzeBtn");
// const resetBtn = document.getElementById("resetBtn");

// const statusMessage = document.getElementById("status");

// const atsScore = document.getElementById("atsScore");
// const matchedSkills = document.getElementById("matchedSkills");
// const missingSkills = document.getElementById("missingSkills");

// const experienceResult = document.getElementById("experienceResult");
// const educationResult = document.getElementById("educationResult");
// const roleSimilarity = document.getElementById("roleSimilarity");

// const resultContent = document.getElementById("resultContent");

// // Chart variables
// let skillsChart = null;
// let scoreChart = null;
// let requiredSkillsChart = null;


// // Submit form
// resumeForm.addEventListener("submit", async function(event) {

//     event.preventDefault();

//     console.log("Submit handler fired");

//     const resume = fileInput.files[0];
//     const jd = jobDescription.value.trim();

//     if (!resume) {
//         statusMessage.textContent = "Please upload your resume.";
//         return;
//     }

//     if (!jd) {
//         statusMessage.textContent = "Please enter a job description.";
//         return;
//     }

//     if (!resume.name.toLowerCase().endsWith(".pdf")) {
//         statusMessage.textContent = "Only PDF files are allowed.";
//         return;
//     }

//     // Prepare form data
//     const formData = new FormData();

//     formData.append("resume", resume);
//     formData.append("job_description", jd);

//     // Loading state
//     analyzeBtn.disabled = true;
//     analyzeBtn.textContent = "Analyzing...";
//     statusMessage.textContent = "Please wait. Analyzing your resume...";

//     try {

//         // Send request to FastAPI
//         const response = await fetch(API_URL, {
//             method: "POST",
//             body: formData
//         });

//         const results = await response.json();

//         if (!response.ok) {
//             throw new Error(results.detail || "Something went wrong.");
//         }

//         console.log("API Response:", results);

//         // Display results
//         displayResults(results);

//         statusMessage.textContent = "Resume analyzed successfully!";

//         document.getElementById("results").scrollIntoView({
//             behavior: "smooth"
//         });

//     } catch (error) {

//         console.error("Error:", error);

//         statusMessage.textContent =
//             "Error: " + error.message;

//     } finally {

//         analyzeBtn.disabled = false;
//         analyzeBtn.textContent = "Analyze Resume";

//     }

// });


// // Display API results
// function displayResults(results) {

//     const skills = results.skills || {};
//     const experience = results.experience || {};
//     const education = results.education || {};

//     // ATS score
//     const score = Number(results.ats_score || 0);

//     atsScore.textContent = score.toFixed(2) + "%";

//     // Skills
//     const resumeSkills = skills.resume_skills || [];
//     const requiredSkills = skills.required_skills || [];
//     const matched = skills.matched_skills || [];
//     const missing = skills.missing_skills || [];

//     matchedSkills.innerHTML = createSkillList(matched);
//     missingSkills.innerHTML = createSkillList(missing);

//     // Experience
//     experienceResult.textContent =
//         experience.experience_match === 1
//             ? "Experience Requirement Met"
//             : "Experience Requirement Not Met";

//     // Education
//     educationResult.textContent =
//         education.resume_education || "Unknown";

//     // Role similarity
//     const similarity = Number(results.role_similarity || 0);

//     roleSimilarity.textContent =
//         (similarity <= 1
//             ? similarity * 100
//             : similarity).toFixed(2) + "%";

//     // Update charts
//     createSkillsChart(resumeSkills, matched);
//     createScoreChart(score);
//     createRequiredSkillsChart(matched, missing);
// }


// // Create skill list
// function createSkillList(skills) {

//     if (!skills.length) {
//         return "<p>No skills found</p>";
//     }

//     return `
//         <ul class="skill-list">
//             ${skills.map(skill => `<li>${escapeHTML(skill)}</li>`).join("")}
//         </ul>
//     `;
// }


// // Safely display text
// function escapeHTML(value) {

//     return String(value).replace(/[&<>"']/g, function(character) {
//         const entities = {
//             "&": "&amp;",
//             "<": "&lt;",
//             ">": "&gt;",
//             '"': "&quot;",
//             "'": "&#039;"
//         };

//         return entities[character];
//     });

// }


// // Skills chart
// function createSkillsChart(resumeSkills, matched) {

//     const canvas = document.getElementById("skillsChart");

//     if (skillsChart) {
//         skillsChart.destroy();
//     }

//     skillsChart = new Chart(canvas, {

//         type: "bar",

//         data: {
//             labels: ["Resume Skills", "Matched Skills"],

//             datasets: [{
//                 label: "Number of Skills",

//                 data: [
//                     resumeSkills.length,
//                     matched.length
//                 ],

//                 backgroundColor: [
//                     "#6366f1",
//                     "#22c55e"
//                 ],

//                 borderRadius: 8
//             }]
//         },

//         options: {
//             responsive: true,
//             maintainAspectRatio: true,

//             scales: {
//                 y: {
//                     beginAtZero: true,
//                     ticks: {
//                         precision: 0
//                     }
//                 }
//             }
//         }

//     });

// }


// // ATS score chart
// function createScoreChart(score) {

//     const canvas = document.getElementById("scoreChart");

//     if (scoreChart) {
//         scoreChart.destroy();
//     }

//     scoreChart = new Chart(canvas, {

//         type: "doughnut",

//         data: {

//             labels: ["ATS Score", "Remaining"],

//             datasets: [{
//                 data: [
//                     score,
//                     Math.max(0, 100 - score)
//                 ],

//                 backgroundColor: [
//                     "#6366f1",
//                     "#e5e7eb"
//                 ],

//                 borderWidth: 0
//             }]

//         },

//         options: {
//             responsive: true,
//             maintainAspectRatio: true,

//             plugins: {
//                 legend: {
//                     position: "bottom"
//                 }
//             }
//         }

//     });

// }


// // Required skills chart
// function createRequiredSkillsChart(matched, missing) {

//     const canvas = document.getElementById("requiredSkillsChart");

//     if (requiredSkillsChart) {
//         requiredSkillsChart.destroy();
//     }

//     requiredSkillsChart = new Chart(canvas, {

//         type: "pie",

//         data: {

//             labels: ["Matched Skills", "Missing Skills"],

//             datasets: [{
//                 data: [
//                     matched.length,
//                     missing.length
//                 ],

//                 backgroundColor: [
//                     "#22c55e",
//                     "#ef4444"
//                 ],

//                 borderWidth: 0
//             }]

//         },

//         options: {
//             responsive: true,
//             maintainAspectRatio: true,

//             plugins: {
//                 legend: {
//                     position: "bottom"
//                 }
//             }
//         }

//     });

// }


// // Reset form and results
// resetBtn.addEventListener("click", function() {

//     resumeForm.reset();

//     atsScore.textContent = "--%";

//     matchedSkills.innerHTML = "--";
//     missingSkills.innerHTML = "--";

//     experienceResult.textContent = "--";
//     educationResult.textContent = "--";
//     roleSimilarity.textContent = "--";

//     statusMessage.textContent = "";

//     if (skillsChart) {
//         skillsChart.destroy();
//         skillsChart = null;
//     }

//     if (scoreChart) {
//         scoreChart.destroy();
//         scoreChart = null;
//     }

//     if (requiredSkillsChart) {
//         requiredSkillsChart.destroy();
//         requiredSkillsChart = null;
//     }

// });










console.log("Smart Resume Screener JavaScript Loaded");

// API URL
const API_URL = "http://127.0.0.1:8000/screen-resume";

// HTML elements
const resumeForm = document.getElementById("resumeForm");
const fileInput = document.getElementById("resume");
const jobDescription = document.getElementById("jobDescription");

const analyzeBtn = document.getElementById("analyzeBtn");
const resetBtn = document.getElementById("resetBtn");

const statusMessage = document.getElementById("status");

const atsScore = document.getElementById("atsScore");
const matchedSkills = document.getElementById("matchedSkills");
const missingSkills = document.getElementById("missingSkills");

const experienceResult = document.getElementById("experienceResult");
const educationResult = document.getElementById("educationResult");
const roleSimilarity = document.getElementById("roleSimilarity");

const recommendationsContainer =
    document.getElementById("recommendationsContainer");

// Chart variables
let skillsChart = null;
let scoreChart = null;
let requiredSkillsChart = null;


// ==========================================
// 1. SUBMIT RESUME FORM
// ==========================================

resumeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const resume = fileInput.files[0];
    const jd = jobDescription.value.trim();

    // Validate resume
    if (!resume) {
        statusMessage.textContent = "Please upload your resume.";
        return;
    }

    if (!jd) {
        statusMessage.textContent = "Please enter a job description.";
        return;
    }

    if (!resume.name.toLowerCase().endsWith(".pdf")) {
        statusMessage.textContent = "Only PDF files are allowed.";
        return;
    }

    // Prepare form data
    const formData = new FormData();

    formData.append("resume", resume);
    formData.append("job_description", jd);

    // Loading state
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = "Analyzing...";

    statusMessage.textContent =
        "Please wait. Analyzing your resume...";

    try {

        // Send request to FastAPI
        const response = await fetch(API_URL, {
            method: "POST",
            body: formData
        });

        const results = await response.json();

        if (!response.ok) {
            throw new Error(
                results.detail || "Something went wrong."
            );
        }

        console.log("API Response:", results);

        // Display results
        displayResults(results);

        statusMessage.textContent =
            "Resume analyzed successfully!";

        document.getElementById("results").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {

        console.error("Error:", error);

        statusMessage.textContent =
            "Error: " + error.message;

    } finally {

        analyzeBtn.disabled = false;
        analyzeBtn.textContent = "Analyze Resume";

    }

});


// ==========================================
// 2. DISPLAY ANALYSIS RESULTS
// ==========================================

function displayResults(results) {

    const skills = results.skills || {};
    const experience = results.experience || {};
    const education = results.education || {};

    // ATS Score
    const score = Number(results.ats_score || 0);

    atsScore.textContent = score.toFixed(2) + "%";

    // Skills
    const resumeSkills = skills.resume_skills || [];
    const matched = skills.matched_skills || [];
    const missing = skills.missing_skills || [];

    matchedSkills.innerHTML = createSkillList(matched);
    missingSkills.innerHTML = createSkillList(missing);

    // Experience
    experienceResult.textContent =
        Number(experience.experience_match) === 1
            ? "Experience Requirement Met"
            : "Experience Requirement Not Met";

    // Education
    educationResult.textContent =
        education.resume_education || "Unknown";

    // Role Similarity
    const similarity = Number(results.role_similarity || 0);

    roleSimilarity.textContent =
        (similarity <= 1
            ? similarity * 100
            : similarity).toFixed(2) + "%";

    // Display recommendations
    displayRecommendations(results.recommendations || []);

    // Update charts
    createSkillsChart(resumeSkills, matched);
    createScoreChart(score);
    createRequiredSkillsChart(matched, missing);

}


// ==========================================
// 3. DISPLAY RESUME IMPROVEMENT RECOMMENDATIONS
// ==========================================

function displayRecommendations(recommendations) {

    if (!recommendationsContainer) {
        console.error("Recommendations container not found.");
        return;
    }

    // Check whether recommendations exist
    if (!Array.isArray(recommendations) || recommendations.length === 0) {

        recommendationsContainer.innerHTML = `
            <p>No recommendations available for this resume.</p>
        `;

        return;
    }

    // Generate recommendation cards
    recommendationsContainer.innerHTML = recommendations.map(function(item) {

        const title = escapeHTML(item.title || "Resume Improvement");
        const suggestion = escapeHTML(
            item.suggestion || "No suggestion available."
        );

        const priority = String(item.priority || "Medium");

        // Allow only known priority values for CSS classes
        const priorityClass = ["high", "medium", "low"].includes(
            priority.toLowerCase()
        )
            ? priority.toLowerCase()
            : "medium";

        return `
            <div class="recommendation-card">

                <div class="recommendation-header">

                    <h3>${title}</h3>

                    <span class="priority-badge priority-${priorityClass}">
                        ${escapeHTML(priority)}
                    </span>

                </div>

                <p>${suggestion}</p>

            </div>
        `;

    }).join("");

}


// ==========================================
// 4. CREATE SKILL LIST
// ==========================================

function createSkillList(skills) {

    if (!skills || skills.length === 0) {
        return "<p>No skills found</p>";
    }

    return `
        <ul class="skill-list">
            ${skills.map(function(skill) {
                return `<li>${escapeHTML(skill)}</li>`;
            }).join("")}
        </ul>
    `;

}


// ==========================================
// 5. SAFELY DISPLAY TEXT
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// ==========================================
// 6. GRAPH 1: SKILLS ANALYSIS
// ==========================================

function createSkillsChart(resumeSkills, matched) {

    const canvas = document.getElementById("skillsChart");

    if (skillsChart) {
        skillsChart.destroy();
    }

    skillsChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Resume Skills",
                "Matched Skills"
            ],

            datasets: [{

                label: "Number of Skills",

                data: [
                    resumeSkills.length,
                    matched.length
                ],

                backgroundColor: [
                    "#6366f1",
                    "#22c55e"
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,
            maintainAspectRatio: true,

            scales: {

                y: {
                    beginAtZero: true,

                    ticks: {
                        precision: 0
                    }
                }

            }

        }

    });

}


// ==========================================
// 7. GRAPH 2: ATS SCORE ANALYSIS
// ==========================================

function createScoreChart(score) {

    const canvas = document.getElementById("scoreChart");

    if (scoreChart) {
        scoreChart.destroy();
    }

    scoreChart = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [
                "ATS Score",
                "Remaining"
            ],

            datasets: [{

                data: [
                    score,
                    Math.max(0, 100 - score)
                ],

                backgroundColor: [
                    "#6366f1",
                    "#e5e7eb"
                ],

                borderWidth: 0

            }]

        },

        options: {

            responsive: true,
            maintainAspectRatio: true,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });

}


// ==========================================
// 8. GRAPH 3: REQUIRED SKILLS ANALYSIS
// ==========================================

function createRequiredSkillsChart(matched, missing) {

    const canvas = document.getElementById("requiredSkillsChart");

    if (requiredSkillsChart) {
        requiredSkillsChart.destroy();
    }

    requiredSkillsChart = new Chart(canvas, {

        type: "pie",

        data: {

            labels: [
                "Matched Skills",
                "Missing Skills"
            ],

            datasets: [{

                data: [
                    matched.length,
                    missing.length
                ],

                backgroundColor: [
                    "#22c55e",
                    "#ef4444"
                ],

                borderWidth: 0

            }]

        },

        options: {

            responsive: true,
            maintainAspectRatio: true,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });

}


// ==========================================
// 9. RESET FORM AND RESULTS
// ==========================================

resetBtn.addEventListener("click", function() {

    // Reset form
    resumeForm.reset();

    // Reset ATS score
    atsScore.textContent = "--%";

    // Reset skills
    matchedSkills.innerHTML = "--";
    missingSkills.innerHTML = "--";

    // Reset experience and education
    experienceResult.textContent = "--";
    educationResult.textContent = "--";
    roleSimilarity.textContent = "--";

    // Reset recommendations
    recommendationsContainer.innerHTML = `
        <p>Recommendations will appear after resume analysis.</p>
    `;

    // Reset status
    statusMessage.textContent = "";

    // Destroy charts
    if (skillsChart) {
        skillsChart.destroy();
        skillsChart = null;
    }

    if (scoreChart) {
        scoreChart.destroy();
        scoreChart = null;
    }

    if (requiredSkillsChart) {
        requiredSkillsChart.destroy();
        requiredSkillsChart = null;
    }

});

