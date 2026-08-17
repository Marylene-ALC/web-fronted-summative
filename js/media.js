/* ==========================================================
   SKILLQUEST
   INTERACTIVE MEDIA ENGINE

   Description:
   Controls the two interactive media missions:

   Mission 7:
   Interactive image hotspot.

   Mission 8:
   HTML5 video scenario with an automatic timestamp pause.

   The final video mission also completes the assessment,
   saves the player's progress and unlocks the Results page.
========================================================== */


/* ==========================================================
   MISSION 7 - IMAGE HOTSPOT ELEMENTS
========================================================== */

const computerLabHotspot =
    document.getElementById("computerLabHotspot");

const hotspotFeedback =
    document.getElementById("hotspotFeedback");


/*
   Prevents Mission 7 from awarding points more than once.
*/
let hotspotAnswered = false;


/* ==========================================================
   MISSION 7 - HOTSPOT EVENT
========================================================== */

if (computerLabHotspot) {

    computerLabHotspot.addEventListener(
        "click",
        function () {

            /*
               Do nothing if the hotspot was already selected.
            */
            if (hotspotAnswered) {

                return;

            }


            /*
               Mark Mission 7 as completed.
            */
            hotspotAnswered = true;


            /*
               Apply visual feedback to the hotspot.
            */
            computerLabHotspot.classList.add(
                "hotspot-correct"
            );


            /*
               Mission 7 measures Critical Thinking.

               updateScore() comes from scoring.js.
            */
            if (
                typeof updateScore === "function"
            ) {

                updateScore(
                    "critical",
                    10
                );

            }


            /*
               Add the hotspot points to the overall score.

               playerScore is declared in quiz.js.
            */
            if (
                typeof playerScore !== "undefined"
            ) {

                playerScore += 10;

            }


            /*
               Give the player inline feedback.
            */
            if (hotspotFeedback) {

                hotspotFeedback.textContent =
                    "Location selected. Mission completed.";

            }


            /*
               Reveal the Next Mission button.

               Mission 7 originally hides this button
               until the hotspot has been selected.
            */
            if (
                typeof nextBtn !== "undefined" &&
                nextBtn
            ) {

                nextBtn.classList.remove(
                    "hidden"
                );

            }

        }
    );

}



/* ==========================================================
   MISSION 8 - VIDEO ELEMENTS
========================================================== */

const missionVideo =
    document.getElementById("missionVideo");

const videoDecision =
    document.getElementById("videoDecision");

const videoFeedback =
    document.getElementById("videoFeedback");

const videoAnswers =
    document.querySelectorAll(".video-answer");


/* ==========================================================
   VIDEO SETTINGS
========================================================== */

/*
   The video automatically pauses when it reaches
   this timestamp.

   Change this number if you want the pause to happen
   earlier or later in the video.
*/
const VIDEO_PAUSE_TIME = 5;


/*
   Prevents the video timestamp event from triggering
   more than once during the mission.
*/
let videoDecisionTriggered = false;


/*
   Prevents Mission 8 from being scored more than once.
*/
let videoAnswered = false;


/*
   Prevents the final Results redirect from running twice.
*/
let quizCompletionStarted = false;


/* ==========================================================
   PREPARE VIDEO MISSION
========================================================== */

/*
   quiz.js calls this function whenever Mission 8 loads.
*/
function prepareVideoMission() {

    /*
       Stop safely if the video does not exist.
    */
    if (!missionVideo) {

        return;

    }


    /*
       Reset Mission 8 state.
    */
    videoDecisionTriggered = false;

    videoAnswered = false;

    quizCompletionStarted = false;


    /*
       Restart the video from the beginning.
    */
    missionVideo.pause();

    missionVideo.currentTime = 0;


    /*
       Hide the decision panel until the correct
       timestamp is reached.
    */
    if (videoDecision) {

        videoDecision.classList.add(
            "hidden"
        );

    }


    /*
       Clear old feedback.
    */
    if (videoFeedback) {

        videoFeedback.textContent = "";

    }


    /*
       Reset all video answer buttons.
    */
    videoAnswers.forEach(
        function (button) {

            button.disabled = false;

            button.classList.remove(
                "selected"
            );

        }
    );

}



/* ==========================================================
   VIDEO TIMESTAMP TRIGGER
========================================================== */

if (missionVideo) {

    missionVideo.addEventListener(
        "timeupdate",
        function () {

            /*
               Pause when the programmed timestamp is reached.
            */
            if (
                missionVideo.currentTime >= VIDEO_PAUSE_TIME &&
                !videoDecisionTriggered
            ) {

                /*
                   Mark the decision trigger as used.
                */
                videoDecisionTriggered = true;


                /*
                   Automatically pause the HTML5 video.
                */
                missionVideo.pause();


                /*
                   Reveal the decision challenge.
                */
                if (videoDecision) {

                    videoDecision.classList.remove(
                        "hidden"
                    );

                }


                /*
                   Give the player instructions.
                */
                if (videoFeedback) {

                    videoFeedback.textContent =
                        "Decision point reached. Select a response to continue.";

                }

            }

        }
    );

}



/* ==========================================================
   VIDEO ANSWER EVENTS
========================================================== */

videoAnswers.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                /*
                   Prevent duplicate scoring.
                */
                if (videoAnswered) {

                    return;

                }


                /*
                   Mission 8 has now been answered.
                */
                videoAnswered = true;


                /*
                   Read the point value stored in the
                   button's data-points attribute.
                */
                const points =
                    Number(
                        button.dataset.points
                    );


                /*
                   Show which answer was selected.
                */
                button.classList.add(
                    "selected"
                );


                /*
                   Disable all video answers.
                */
                videoAnswers.forEach(
                    function (answerButton) {

                        answerButton.disabled = true;

                    }
                );


                /*
                   Mission 8 evaluates Communication.
                */
                if (
                    typeof updateScore === "function"
                ) {

                    updateScore(
                        "communication",
                        points
                    );

                }


                /*
                   Add points to the overall quiz score.
                */
                if (
                    typeof playerScore !== "undefined"
                ) {

                    playerScore += points;

                }


                /*
                   Provide inline feedback.
                */
                if (videoFeedback) {

                    videoFeedback.textContent =
                        "Decision recorded. Continuing scenario...";

                }


                /*
                   Brief delay before resuming the video.
                */
                setTimeout(
                    function () {

                        /*
                           Hide the decision panel.
                        */
                        if (videoDecision) {

                            videoDecision.classList.add(
                                "hidden"
                            );

                        }


                        /*
                           Continue playing the video.
                        */
                        missionVideo.play();

                    },
                    700
                );

            }
        );

    }
);



/* ==========================================================
   COMPLETE SKILLQUEST
========================================================== */

function completeSkillQuest() {

    /*
       Prevent duplicate completion.
    */
    if (quizCompletionStarted) {

        return;

    }


    quizCompletionStarted = true;


    /*
       Stop the countdown timer if the student
       completed the quiz before time expired.
    */
    if (
        typeof stopTimer === "function"
    ) {

        stopTimer();

    }


    /*
       Save category scores, XP and other scoring data.

       finishQuiz() comes from scoring.js.
    */
    if (
        typeof finishQuiz === "function"
    ) {

        finishQuiz();

    }


    /*
       Save the player's overall score.
    */
    if (
        typeof playerScore !== "undefined"
    ) {

        localStorage.setItem(
            "playerScore",
            playerScore
        );

    }


    /*
       IMPORTANT:

       This flag tells app.js that Results can now
       appear in the navigation bar.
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
       Show final feedback before leaving the page.
    */
    if (videoFeedback) {

        videoFeedback.textContent =
            "Final mission completed. Preparing your results...";

    }


    /*
       Send the player to the Results page.
    */
    setTimeout(
        function () {

            window.location.href =
                "results.html";

        },
        1200
    );

}



/* ==========================================================
   VIDEO FINISHED
========================================================== */

if (missionVideo) {

    missionVideo.addEventListener(
        "ended",
        function () {

            /*
               The player must answer the decision challenge
               before Mission 8 can complete.
            */
            if (!videoAnswered) {

                if (videoFeedback) {

                    videoFeedback.textContent =
                        "Complete the decision challenge before finishing the mission.";

                }

                return;

            }


            /*
               Complete SkillQuest and unlock Results.
            */
            completeSkillQuest();

        }
    );

}