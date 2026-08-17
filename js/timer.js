/* ==========================================================
   SKILLQUEST
   TIMER ENGINE

   Author: Your Name

   Description:
   Controls the SkillQuest countdown timer using setInterval().
   The timer provides visual warning states, handles timeouts,
   locks quiz controls when time expires, saves the player's
   current results, and automatically redirects to Results.
========================================================== */


/* ==========================================================
   TIMER SETTINGS
========================================================== */

/*
   Total quiz duration.

   5 minutes = 300 seconds.
*/
let timeRemaining = 300;


/*
   Stores the ID returned by setInterval().

   This allows us to stop the timer later using clearInterval().
*/
let countdown = null;


/*
   Prevents the timeout function from running more than once.
*/
let quizHasTimedOut = false;


/* ==========================================================
   HTML ELEMENTS
========================================================== */

const timerDisplay =
    document.getElementById("timer");


/* ==========================================================
   FORMAT TIMER
========================================================== */

/*
   Converts seconds into MM:SS format.

   Example:
   125 seconds becomes 02:05.
*/
function formatTime(totalSeconds) {

    const minutes =
        Math.floor(totalSeconds / 60);

    const seconds =
        totalSeconds % 60;


    /*
       padStart() ensures both values always contain
       two digits.
    */
    const formattedMinutes =
        String(minutes).padStart(2, "0");

    const formattedSeconds =
        String(seconds).padStart(2, "0");


    return (
        formattedMinutes +
        ":" +
        formattedSeconds
    );

}


/* ==========================================================
   UPDATE TIMER DISPLAY
========================================================== */

function updateTimerDisplay() {

    /*
       Stop safely if the timer element cannot be found.
    */
    if (!timerDisplay) {

        return;

    }


    /*
       Display the current remaining time.
    */
    timerDisplay.textContent =
        formatTime(timeRemaining);


    /*
       Remove old warning states before applying
       the correct state.
    */
    timerDisplay.classList.remove(
        "timer-warning",
        "timer-danger"
    );


    /*
       Final 30 seconds:
       activate the strongest danger state.
    */
    if (timeRemaining <= 30) {

        timerDisplay.classList.add(
            "timer-danger"
        );

    }

    /*
       Final 60 seconds:
       activate warning state.
    */
    else if (timeRemaining <= 60) {

        timerDisplay.classList.add(
            "timer-warning"
        );

    }

}


/* ==========================================================
   START TIMER
========================================================== */

function startTimer() {

    /*
       Prevent multiple intervals accidentally
       running at the same time.
    */
    if (countdown !== null) {

        clearInterval(countdown);

    }


    /*
       Draw the starting value immediately.

       Without this, the player would need to wait
       one second before seeing the timer.
    */
    updateTimerDisplay();


    /*
       setInterval() executes once every 1000 milliseconds,
       which equals one second.
    */
    countdown = setInterval(
        function () {

            /*
               Reduce remaining time.
            */
            timeRemaining--;


            /*
               Never allow a negative timer.
            */
            if (timeRemaining < 0) {

                timeRemaining = 0;

            }


            /*
               Refresh the visible timer.
            */
            updateTimerDisplay();


            /*
               Check whether time has expired.
            */
            if (timeRemaining <= 0) {

                /*
                   Stop setInterval().
                */
                clearInterval(countdown);

                countdown = null;


                /*
                   Trigger timeout behaviour.
                */
                quizTimeout();

            }

        },
        1000
    );

}


/* ==========================================================
   LOCK QUIZ CONTROLS
========================================================== */

function lockQuizControls() {

    /*
       Select all interactive quiz controls.
    */
    const quizControls =
        document.querySelectorAll(
            ".answer-btn, " +
            ".video-answer, " +
            "#previousBtn, " +
            "#nextBtn, " +
            "#computerLabHotspot"
        );


    /*
       Disable every matching control.
    */
    quizControls.forEach(
        function (control) {

            /*
               Buttons support disabled directly.
            */
            if (
                control.tagName === "BUTTON"
            ) {

                control.disabled = true;

            }


            /*
               Prevent mouse interaction with hotspots
               or other interactive elements.
            */
            control.style.pointerEvents =
                "none";


            /*
               Give visual feedback that the game is locked.
            */
            control.classList.add(
                "quiz-locked"
            );

        }
    );


    /*
       Pause Mission 8 video if it happens to be
       playing when the timer expires.
    */
    const missionVideo =
        document.getElementById(
            "missionVideo"
        );


    if (missionVideo) {

        missionVideo.pause();

    }

}


/* ==========================================================
   DISPLAY TIMEOUT MESSAGE
========================================================== */

function showTimeoutMessage() {

    /*
       Locate the main quiz card.
    */
    const quizCard =
        document.querySelector(
            ".quiz-card"
        );


    if (!quizCard) {

        return;

    }


    /*
       Avoid creating duplicate timeout messages.
    */
    if (
        document.getElementById(
            "timeoutMessage"
        )
    ) {

        return;

    }


    /*
       Dynamically create an inline timeout notification.
    */
    const timeoutMessage =
        document.createElement("div");


    timeoutMessage.id =
        "timeoutMessage";


    timeoutMessage.classList.add(
        "timeout-message"
    );


    timeoutMessage.innerHTML = `
        <h3>⏰ Time's Up!</h3>

        <p>
            Your current SkillQuest progress has been saved.
            Preparing your results...
        </p>
    `;


    /*
       Place the message at the beginning of the quiz card.
    */
    quizCard.prepend(
        timeoutMessage
    );

}


/* ==========================================================
   QUIZ TIMEOUT
========================================================== */

function quizTimeout() {

    /*
       Prevent this function from running twice.
    */
    if (quizHasTimedOut) {

        return;

    }


    quizHasTimedOut = true;


    /*
       Lock the game immediately.
    */
    lockQuizControls();


    /*
       Show inline visual feedback.
    */
    showTimeoutMessage();


    /*
       Save the existing overall score.
    */
    localStorage.setItem(
        "playerScore",
        playerScore
    );


    /*
       Save category scores, XP and speed multiplier.

       finishQuiz() comes from scoring.js.
    */
    if (
        typeof finishQuiz === "function"
    ) {

        finishQuiz();

    }


    /*
       Record that the quiz ended because of a timeout.

       The Results page can later use this to display
       a special message if we want.
    */
    localStorage.setItem(
        "quizTimedOut",
        "true"
    );


    /*
       Wait two seconds so the student can see the
       timeout message before redirecting.
    */
    setTimeout(
        function () {

            window.location.href =
                "results.html";

        },
        2000
    );

}


/* ==========================================================
   STOP TIMER MANUALLY
========================================================== */

/*
   This function can be called if the player completes
   all missions before the countdown reaches zero.
*/
function stopTimer() {

    if (countdown !== null) {

        clearInterval(countdown);

        countdown = null;

    }

}


/* ==========================================================
   START SKILLQUEST TIMER
========================================================== */

startTimer();