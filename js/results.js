/* ==========================================================
   SKILLQUEST
   RESULTS PAGE

   Description:
   Reads the player's saved scores from localStorage,
   converts each skill score into a percentage,
   ranks all four skills, and displays the player's
   strongest and supporting strengths.
========================================================== */


/* ==========================================================
   HTML ELEMENTS
========================================================== */

const xpDisplay =
    document.getElementById("xpDisplay");

const bestSkill =
    document.getElementById("bestSkill");

const playerTitle =
    document.getElementById("playerTitle");

const playerDescription =
    document.getElementById("playerDescription");


/* ==========================================================
   LOAD SAVED SCORES
========================================================== */

const xp =
    Number(
        localStorage.getItem("xp")
    ) || 0;


const communication =
    Number(
        localStorage.getItem("communication")
    ) || 0;


const leadership =
    Number(
        localStorage.getItem("leadership")
    ) || 0;


const critical =
    Number(
        localStorage.getItem("critical")
    ) || 0;


const time =
    Number(
        localStorage.getItem("time")
    ) || 0;


/* ==========================================================
   DISPLAY XP
========================================================== */

if (xpDisplay) {

    xpDisplay.textContent =
        xp;

}


/* ==========================================================
   MAXIMUM POSSIBLE SCORES
========================================================== */

/*
   Communication:
   Mission 1 + Mission 5 + Mission 8
   Maximum = 30

   Leadership:
   Mission 2 + Mission 6
   Maximum = 20

   Critical Thinking:
   Mission 3 + Mission 7
   Maximum = 20

   Time Management:
   Mission 4
   Maximum = 10
*/

const maximumScores = {

    communication: 30,

    leadership: 20,

    critical: 20,

    time: 10

};


/* ==========================================================
   CALCULATE PERCENTAGES
========================================================== */

function calculatePercentage(
    score,
    maximum
) {

    if (maximum === 0) {

        return 0;

    }


    return Math.round(
        (score / maximum) * 100
    );

}


/* ==========================================================
   CREATE SKILL RESULTS
========================================================== */

const skills = [

    {

        name:
            "Communication",

        score:
            communication,

        percentage:
            calculatePercentage(
                communication,
                maximumScores.communication
            )

    },

    {

        name:
            "Leadership",

        score:
            leadership,

        percentage:
            calculatePercentage(
                leadership,
                maximumScores.leadership
            )

    },

    {

        name:
            "Critical Thinking",

        score:
            critical,

        percentage:
            calculatePercentage(
                critical,
                maximumScores.critical
            )

    },

    {

        name:
            "Time Management",

        score:
            time,

        percentage:
            calculatePercentage(
                time,
                maximumScores.time
            )

    }

];


/* ==========================================================
   RANK SKILLS
========================================================== */

/*
   Rank by percentage instead of raw points.

   This gives each skill a fair comparison even though
   the skills appear in different numbers of missions.
*/

skills.sort(
    function (a, b) {

        return (
            b.percentage -
            a.percentage
        );

    }
);


/* ==========================================================
   TOP SKILLS
========================================================== */

const primarySkill =
    skills[0];

const secondarySkill =
    skills[1];

const thirdSkill =
    skills[2];

const developingSkill =
    skills[3];


/* ==========================================================
   DISPLAY STRONGEST SKILL
========================================================== */

if (bestSkill) {

    bestSkill.textContent =
        primarySkill.name +
        " (" +
        primarySkill.percentage +
        "%)";

}


/* ==========================================================
   PLAYER PROFILE
========================================================== */

switch (primarySkill.name) {


    /* ------------------------------------------------------
       COMMUNICATION
    ------------------------------------------------------ */

    case "Communication":

        if (playerTitle) {

            playerTitle.textContent =
                "The Communicator";

        }


        if (playerDescription) {

            playerDescription.textContent =
                "Communication is your strongest SkillQuest area at " +
                primarySkill.percentage +
                "%. You show confidence in expressing ideas, participating in discussions and connecting with others. " +
                "Your next strongest skill is " +
                secondarySkill.name +
                " at " +
                secondarySkill.percentage +
                "%, followed by " +
                thirdSkill.name +
                " at " +
                thirdSkill.percentage +
                "%.";

        }

        break;



    /* ------------------------------------------------------
       LEADERSHIP
    ------------------------------------------------------ */

    case "Leadership":

        if (playerTitle) {

            playerTitle.textContent =
                "The Leader";

        }


        if (playerDescription) {

            playerDescription.textContent =
                "Leadership is your strongest SkillQuest area at " +
                primarySkill.percentage +
                "%. You show confidence in taking responsibility, supporting others and helping groups move toward decisions. " +
                "Your next strongest skill is " +
                secondarySkill.name +
                " at " +
                secondarySkill.percentage +
                "%, followed by " +
                thirdSkill.name +
                " at " +
                thirdSkill.percentage +
                "%.";

        }

        break;



    /* ------------------------------------------------------
       CRITICAL THINKING
    ------------------------------------------------------ */

    case "Critical Thinking":

        if (playerTitle) {

            playerTitle.textContent =
                "The Strategist";

        }


        if (playerDescription) {

            playerDescription.textContent =
                "Critical Thinking is your strongest SkillQuest area at " +
                primarySkill.percentage +
                "%. You tend to analyse situations carefully, consider possible solutions and respond thoughtfully to challenges. " +
                "Your next strongest skill is " +
                secondarySkill.name +
                " at " +
                secondarySkill.percentage +
                "%, followed by " +
                thirdSkill.name +
                " at " +
                thirdSkill.percentage +
                "%.";

        }

        break;



    /* ------------------------------------------------------
       TIME MANAGEMENT
    ------------------------------------------------------ */

    case "Time Management":

        if (playerTitle) {

            playerTitle.textContent =
                "The Planner";

        }


        if (playerDescription) {

            playerDescription.textContent =
                "Time Management is your strongest SkillQuest area at " +
                primarySkill.percentage +
                "%. You show strength in planning, prioritising responsibilities and staying organised. " +
                "Your next strongest skill is " +
                secondarySkill.name +
                " at " +
                secondarySkill.percentage +
                "%, followed by " +
                thirdSkill.name +
                " at " +
                thirdSkill.percentage +
                "%.";

        }

        break;

}


/* ==========================================================
   SAVE RANKED RESULTS
========================================================== */

/*
   These values can later be used by the Canvas,
   results cards or downloadable report.
*/

localStorage.setItem(
    "primarySkill",
    primarySkill.name
);


localStorage.setItem(
    "primarySkillPercentage",
    primarySkill.percentage
);


localStorage.setItem(
    "secondarySkill",
    secondarySkill.name
);


localStorage.setItem(
    "secondarySkillPercentage",
    secondarySkill.percentage
);


localStorage.setItem(
    "thirdSkill",
    thirdSkill.name
);


localStorage.setItem(
    "thirdSkillPercentage",
    thirdSkill.percentage
);


localStorage.setItem(
    "developingSkill",
    developingSkill.name
);


localStorage.setItem(
    "developingSkillPercentage",
    developingSkill.percentage
);


/* ==========================================================
   DEVELOPMENT CHECK
========================================================== */

/*
   Useful while testing.

   Open the browser console to see the full ranked profile.
*/

console.log(
    "SkillQuest Ranked Results:",
    skills
);