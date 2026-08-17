/* ==========================================================
   SKILLQUEST
   SCORING ENGINE

   Author: Your Name

   Description:
   Calculates player scores across four soft skills,
   awards XP, applies streak bonuses and speed bonuses,
   and stores the final results.
========================================================== */


/* ==========================================================
   PLAYER SCORES
========================================================== */

let scores = {

    communication: 0,

    leadership: 0,

    critical: 0,

    time: 0

};


/* ==========================================================
   PLAYER XP
========================================================== */

let totalXP = 0;


/* ==========================================================
   STREAK SYSTEM
========================================================== */

let streak = 0;


/* ==========================================================
   UPDATE SCORE
========================================================== */

function updateScore(category, points){

    // Increase the selected category
    scores[category] += points;

    // Increase XP
    totalXP += points;

    // Increase streak
    streak++;

    // Every 3 good answers grants bonus XP
    if(streak % 3 === 0){

        totalXP += 20;

    }

    updateDisplay();

}


/* ==========================================================
   UPDATE DISPLAY
========================================================== */

function updateDisplay(){

    const xpElement = document.getElementById("xp");

    const streakElement = document.getElementById("streak");

    if(xpElement){

        xpElement.textContent = totalXP;

    }

    if(streakElement){

        streakElement.textContent = streak;

    }

}


/* ==========================================================
   SPEED BONUS
========================================================== */

function calculateSpeedBonus(secondsLeft){

    if(secondsLeft >= 180){

        return 1.5;

    }

    else if(secondsLeft >= 120){

        return 1.3;

    }

    else if(secondsLeft >= 60){

        return 1.1;

    }

    return 1;

}


/* ==========================================================
   FINAL SCORE
========================================================== */

function finishQuiz(){

    const multiplier = calculateSpeedBonus(timeRemaining);

    const finalXP = Math.round(totalXP * multiplier);

    localStorage.setItem("xp", finalXP);

    localStorage.setItem("communication", scores.communication);

    localStorage.setItem("leadership", scores.leadership);

    localStorage.setItem("critical", scores.critical);

    localStorage.setItem("time", scores.time);

}