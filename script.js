const questions = [

{
    question: "What do you enjoy doing the most?",
    options: [
        "Creating new ideas",
        "Solving problems",
        "Helping people",
        "Managing things"
    ],
    points: ["Creative", "Tech", "Social", "Business"]
},

{
    question: "Which activity sounds interesting to you?",
    options: [
        "Designing and editing",
        "Learning technology",
        "Teaching others",
        "Planning projects"
    ],
    points: ["Creative", "Tech", "Social", "Business"]
},

{
    question: "What type of work environment do you prefer?",
    options: [
        "Flexible and creative",
        "Research based",
        "People focused",
        "Leadership role"
    ],
    points: ["Creative", "Tech", "Social", "Business"]
},

{
    question: "Which skill would you like to improve?",
    options: [
        "Design skills",
        "Programming skills",
        "Communication skills",
        "Leadership skills"
    ],
    points: ["Creative", "Tech", "Social", "Business"]
},

{
    question: "What describes you best?",
    options: [
        "I imagine new things",
        "I love finding solutions",
        "I like supporting people",
        "I like making decisions"
    ],
    points: ["Creative", "Tech", "Social", "Business"]
}

];



let currentQuestion = 0;

let scores = {
    Creative: 0,
    Tech: 0,
    Social: 0,
    Business: 0
};

let selectedAnswer = false;
let selectedCategory = "";



function loadQuestion() {

    selectedAnswer = false;

    let q = questions[currentQuestion];

    document.getElementById("question").innerHTML =
        q.question;
document.getElementById("progressBar").style.width =
((currentQuestion + 1) / questions.length) * 100 + "%";

document.getElementById("progressText").innerHTML =
"Question " + (currentQuestion + 1) + " of " + questions.length;
    document.getElementById("nextBtn").innerHTML =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next →";

    let options = document.getElementById("options");

    options.innerHTML = "";

    q.options.forEach((option, index) => {

        let button = document.createElement("button");

        button.innerHTML = option;

        button.onclick = function () {

            document
                .querySelectorAll("#options button")
                .forEach(btn => btn.classList.remove("selected"));

            button.classList.add("selected");

            selectedAnswer = true;

            selectedCategory = q.points[index];

        };

        options.appendChild(button);

    });

}



function nextQuestion() {

    if (!selectedAnswer) {

        alert("Please select an answer first!");

        return;

    }

    scores[selectedCategory]++;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    }

    else {

        let result = Object.keys(scores).reduce((a, b) =>
            scores[a] > scores[b] ? a : b
        );

        const careerData = {

            Creative: {

                percentage: 90,

                skills: [
                    "Creativity",
                    "Design Thinking",
                    "UI/UX Design",
                    "Figma",
                    "Video Editing"
                ],

                careers: [
                    "UI/UX Designer",
                    "Graphic Designer",
                    "Content Creator"
                ]

            },

            Tech: {

                percentage: 92,

                skills: [
                    "Problem Solving",
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "AI Tools"
                ],

                careers: [
                    "Web Developer",
                    "AI Specialist",
                    "Software Engineer"
                ]

            },

            Social: {

                percentage: 88,

                skills: [
                    "Communication",
                    "Leadership",
                    "Public Speaking",
                    "Teamwork",
                    "Empathy"
                ],

                careers: [
                    "Teacher",
                    "Counsellor",
                    "HR Professional"
                ]

            },

            Business: {

                percentage: 91,

                skills: [
                    "Leadership",
                    "Management",
                    "Marketing",
                    "Decision Making",
                    "Entrepreneurship"
                ],

                careers: [
                    "Entrepreneur",
                    "Business Manager",
                    "Marketing Specialist"
                ]

            }

        };

        localStorage.setItem(

            "careerResult",

            JSON.stringify({

                field: result,

                data: careerData[result]

            })

        );

        window.location.href = "result.html";

    }

}



loadQuestion();