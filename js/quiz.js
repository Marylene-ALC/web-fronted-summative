/* ===========================================================
   SKILLQUEST
   QUIZ ENGINE

   Author: Your Name

   Description:
   Stores all SkillQuest missions and dynamically displays
   each mission on the quiz page.

   Missions 1 - 6:
   Multiple-choice questions.

   Mission 7:
   Interactive image hotspot.

   Mission 8:
   Interactive video scenario.

   Results remain locked until the assessment is completed.
=========================================================== */


/* ===========================================================
   QUIZ QUESTIONS
=========================================================== */

const quizQuestions = [


    /* =======================================================
       MISSION 1
       COMMUNICATION
    ======================================================= */

    {

        mission: "Mission 1",

        title: "First Impressions",

        question:
            "You arrive at university and notice a group introducing themselves. What do you do?",

        category: "communication",

        answers: [

            {

                text:
                    "Walk over and introduce yourself confidently.",

                points: 10

            },

            {

                text:
                    "Smile and join the conversation.",

                points: 8

            },

            {

                text:
                    "Wait for someone to invite you.",

                points: 5

            },

            {

                text:
                    "Stay by yourself.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 2
       LEADERSHIP
    ======================================================= */

    {

        mission: "Mission 2",

        title: "Group Assignment",

        question:
            "Your group cannot agree on an idea. What do you do?",

        category: "leadership",

        answers: [

            {

                text:
                    "Lead the discussion respectfully.",

                points: 10

            },

            {

                text:
                    "Suggest voting.",

                points: 8

            },

            {

                text:
                    "Agree with everyone.",

                points: 5

            },

            {

                text:
                    "Leave the decision to others.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 3
       CRITICAL THINKING
    ======================================================= */

    {

        mission: "Mission 3",

        title: "Unexpected Problem",

        question:
            "Your assignment file disappears before submission. What do you do?",

        category: "critical",

        answers: [

            {

                text:
                    "Stay calm and solve the problem.",

                points: 10

            },

            {

                text:
                    "Ask classmates for advice.",

                points: 8

            },

            {

                text:
                    "Panic for a while.",

                points: 5

            },

            {

                text:
                    "Give up.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 4
       TIME MANAGEMENT
    ======================================================= */

    {

        mission: "Mission 4",

        title: "Busy Schedule",

        question:
            "You have three assignments due this week. What do you do?",

        category: "time",

        answers: [

            {

                text:
                    "Create a study schedule.",

                points: 10

            },

            {

                text:
                    "Prioritize the hardest work.",

                points: 8

            },

            {

                text:
                    "Do them randomly.",

                points: 5

            },

            {

                text:
                    "Wait until the last minute.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 5
       COMMUNICATION
    ======================================================= */

    {

        mission: "Mission 5",

        title: "Presentation Day",

        question:
            "You are asked to present your group's work to the class. What do you do?",

        category: "communication",

        answers: [

            {

                text:
                    "Volunteer and prepare well.",

                points: 10

            },

            {

                text:
                    "Present with another teammate.",

                points: 8

            },

            {

                text:
                    "Only speak if asked.",

                points: 5

            },

            {

                text:
                    "Avoid presenting completely.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 6
       LEADERSHIP
    ======================================================= */

    {

        mission: "Mission 6",

        title: "Team Captain",

        question:
            "Your lecturer asks your team to choose a leader. What do you do?",

        category: "leadership",

        answers: [

            {

                text:
                    "Volunteer to coordinate everyone.",

                points: 10

            },

            {

                text:
                    "Help whoever becomes leader.",

                points: 8

            },

            {

                text:
                    "Stay neutral.",

                points: 5

            },

            {

                text:
                    "Refuse any responsibility.",

                points: 2

            }

        ]

    },


    /* =======================================================
       MISSION 7
       IMAGE HOTSPOT
    ======================================================= */

    {

        mission: "Mission 7",

        title: "Campus Hotspot Challenge",

        question:
            "A group project is falling behind. Click the area in the scene where you think the team should meet to discuss the problem and work together.",

        category: "critical",

        type: "hotspot",

        answers: [

            {

                text:
                    "Interactive hotspot response",

                points: 10

            }

        ]

    },


    /* =======================================================
       MISSION 8
       VIDEO SCENARIO
    ======================================================= */

    {

        mission: "Mission 8",

        title: "The Final Decision",

        question:
            "Watch the scenario carefully. The video will pause and ask you how you would respond.",

        category: "communication",

        type: "video",

        answers: [

            {

                text:
                    "Listen to everyone and suggest a calm group discussion.",

                points: 10

            },

            {

                text:
                    "Immediately choose one person's idea.",

                points: 5

            },

            {

                text:
                    "Ignore the disagreement and continue working.",

                points: 2

            },

            {

                text:
                    "Leave the group to solve the problem themselves.",

                points: 1

            }

        ]

    }

];



/* ===========================================================
   QUIZ VARIABLES
=========================================================== */


/*
   Stores the current mission.

   Array positions start at zero:

   0 = Mission 1
   1 = Mission 2
   2 = Mission 3
   3 = Mission 4
   4 = Mission 5
   5 = Mission 6
   6 = Mission 7
   7 = Mission 8
*/

let currentQuestion = 0;


/*
   Stores the player's overall points.
*/

let playerScore = 0;



/* ===========================================================
   HTML ELEMENTS
=========================================================== */

const title =
    document.getElementById(
        "questionTitle"
    );


const question =
    document.getElementById(
        "questionText"
    );


const answers =
    document.querySelector(
        ".answers"
    );


const progressFill =
    document.getElementById(
        "progressFill"
    );


const questionNumber =
    document.getElementById(
        "questionNumber"
    );


const nextBtn =
    document.getElementById(
        "nextBtn"
    );


const previousBtn =
    document.getElementById(
        "previousBtn"
    );



/* ===========================================================
   LOAD QUESTION
=========================================================== */

function loadQuestion() {


    /*
       Get the current mission.
    */

    const current =
        quizQuestions[
            currentQuestion
        ];


    /* -------------------------------------------------------
       UPDATE QUESTION INFORMATION
    ------------------------------------------------------- */

    if (title) {

        title.textContent =
            current.title;

    }


    if (question) {

        question.textContent =
            current.question;

    }


    if (questionNumber) {

        questionNumber.textContent =
            current.mission;

    }



    /* -------------------------------------------------------
       UPDATE PROGRESS BAR
    ------------------------------------------------------- */

    const progressPercentage =
        (
            (
                currentQuestion + 1
            )
            /
            quizQuestions.length
        )
        * 100;


    if (progressFill) {

        progressFill.style.width =
            progressPercentage + "%";

    }



    /* -------------------------------------------------------
       REMOVE PREVIOUS ANSWERS
    ------------------------------------------------------- */

    if (answers) {

        answers.innerHTML = "";

    }



    /* -------------------------------------------------------
       GET SPECIAL MISSION ELEMENTS
    ------------------------------------------------------- */

    const hotspotContainer =
        document.getElementById(
            "hotspotContainer"
        );


    const videoMissionContainer =
        document.getElementById(
            "videoMissionContainer"
        );



    /* -------------------------------------------------------
       HIDE SPECIAL MISSIONS
    ------------------------------------------------------- */

    if (hotspotContainer) {

        hotspotContainer.classList.add(
            "hidden"
        );

    }


    if (videoMissionContainer) {

        videoMissionContainer.classList.add(
            "hidden"
        );

    }



    /* -------------------------------------------------------
       SHOW NORMAL ANSWER AREA
    ------------------------------------------------------- */

    if (answers) {

        answers.classList.remove(
            "hidden"
        );

    }



    /* -------------------------------------------------------
       SHOW NEXT BUTTON BY DEFAULT
    ------------------------------------------------------- */

    if (nextBtn) {

        nextBtn.classList.remove(
            "hidden"
        );

    }



    /* -------------------------------------------------------
       PREVIOUS BUTTON
    ------------------------------------------------------- */

    if (previousBtn) {

        previousBtn.disabled =
            currentQuestion === 0;

    }



    /* =======================================================
       MISSION 7
       IMAGE HOTSPOT
    ======================================================= */

    if (
        current.type === "hotspot"
    ) {


        /*
           Hide normal answers.
        */

        if (answers) {

            answers.classList.add(
                "hidden"
            );

        }


        /*
           Show hotspot mission.
        */

        if (hotspotContainer) {

            hotspotContainer.classList.remove(
                "hidden"
            );

        }


        /*
           The player must complete the hotspot
           before moving forward.
        */

        if (nextBtn) {

            nextBtn.classList.add(
                "hidden"
            );

        }


        return;

    }



    /* =======================================================
       MISSION 8
       VIDEO SCENARIO
    ======================================================= */

    if (
        current.type === "video"
    ) {


        /*
           Hide normal answer buttons.
        */

        if (answers) {

            answers.classList.add(
                "hidden"
            );

        }


        /*
           Show video mission.
        */

        if (videoMissionContainer) {

            videoMissionContainer.classList.remove(
                "hidden"
            );

        }


        /*
           Mission 8 finishes through media.js,
           therefore the normal Next button is hidden.
        */

        if (nextBtn) {

            nextBtn.classList.add(
                "hidden"
            );

        }


        /*
           Reset and prepare the video.

           prepareVideoMission()
           comes from media.js.
        */

        if (
            typeof prepareVideoMission
            === "function"
        ) {

            prepareVideoMission();

        }


        return;

    }



    /* =======================================================
       MISSIONS 1 - 6
       NORMAL MULTIPLE CHOICE
    ======================================================= */

    current.answers.forEach(
        function (answer) {


            /*
               Create answer button.
            */

            const button =
                document.createElement(
                    "button"
                );


            button.type =
                "button";


            button.classList.add(
                "answer-btn"
            );


            button.textContent =
                answer.text;



            /* ------------------------------------------------
               ANSWER CLICK
            ------------------------------------------------ */

            button.addEventListener(
                "click",
                function () {


                    /*
                       Add points to overall score.
                    */

                    playerScore +=
                        answer.points;



                    /*
                       Add points to the appropriate
                       skill category.

                       updateScore()
                       comes from scoring.js.
                    */

                    if (
                        typeof updateScore
                        === "function"
                    ) {

                        updateScore(
                            current.category,
                            answer.points
                        );

                    }



                    /*
                       Continue to next mission.
                    */

                    nextQuestion();

                }
            );



            /*
               Add button to page.
            */

            if (answers) {

                answers.appendChild(
                    button
                );

            }

        }
    );

}



/* ===========================================================
   NEXT QUESTION
=========================================================== */

function nextQuestion() {


    /*
       Continue if another mission remains.
    */

    if (
        currentQuestion <
        quizQuestions.length - 1
    ) {

        currentQuestion++;

        loadQuestion();

        return;

    }



    /* =======================================================
       FALLBACK FINAL COMPLETION
    ======================================================= */

    /*
       Normally Mission 8 is completed through media.js.

       This section is kept as a safe fallback in case
       nextQuestion() is called while Mission 8 is active.
    */


    completeQuiz();

}



/* ===========================================================
   COMPLETE QUIZ
=========================================================== */

function completeQuiz() {


    /*
       Stop the countdown timer if it is still running.

       stopTimer()
       comes from timer.js.
    */

    if (
        typeof stopTimer
        === "function"
    ) {

        stopTimer();

    }



    /*
       Save final skill scores.

       finishQuiz()
       comes from scoring.js.
    */

    if (
        typeof finishQuiz
        === "function"
    ) {

        finishQuiz();

    }



    /*
       Save overall player score.
    */

    localStorage.setItem(
        "playerScore",
        playerScore
    );



    /*
       IMPORTANT:

       The Results navigation link stays hidden
       until this value becomes true.

       app.js reads this value when each page loads.
    */

    localStorage.setItem(
        "skillQuestCompleted",
        "true"
    );



    /*
       This was a normal completion rather than
       a countdown timeout.
    */

    localStorage.setItem(
        "quizTimedOut",
        "false"
    );



    /*
       Open the Results page.
    */

    window.location.href =
        "results.html";

}



/* ===========================================================
   PREVIOUS QUESTION
=========================================================== */

function previousQuestion() {


    /*
       Mission 1 cannot move backwards.
    */

    if (
        currentQuestion > 0
    ) {

        currentQuestion--;

        loadQuestion();

    }

}



/* ===========================================================
   NAVIGATION BUTTON EVENTS
=========================================================== */

if (nextBtn) {

    nextBtn.addEventListener(
        "click",
        nextQuestion
    );

}


if (previousBtn) {

    previousBtn.addEventListener(
        "click",
        previousQuestion
    );

}



/* ===========================================================
   START QUIZ
=========================================================== */

/*
   Display Mission 1 when quiz.js loads.

   IMPORTANT:

   We DO NOT set skillQuestCompleted here.

   Results must remain locked until the player
   actually completes SkillQuest.
*/

loadQuestion();