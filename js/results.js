/* ===========================================
   RESULTS PAGE
=========================================== */

const xpDisplay = document.getElementById("xpDisplay");

const bestSkill = document.getElementById("bestSkill");

const playerTitle = document.getElementById("playerTitle");

const playerDescription = document.getElementById("playerDescription");

const xp = Number(localStorage.getItem("xp")) || 0;

const communication = Number(localStorage.getItem("communication")) || 0;

const leadership = Number(localStorage.getItem("leadership")) || 0;

const critical = Number(localStorage.getItem("critical")) || 0;

const time = Number(localStorage.getItem("time")) || 0;

xpDisplay.textContent = xp;

const skills = [

    {
        name:"Communication",
        score:communication
    },

    {
        name:"Leadership",
        score:leadership
    },

    {
        name:"Critical Thinking",
        score:critical
    },

    {
        name:"Time Management",
        score:time
    }

];

skills.sort(function(a,b){

    return b.score-a.score;

});

bestSkill.textContent = skills[0].name;

switch(skills[0].name){

case "Communication":

playerTitle.textContent="🏆 The Communicator";

playerDescription.textContent="You enjoy connecting with people and expressing ideas clearly.";

break;

case "Leadership":

playerTitle.textContent="👑 The Leader";

playerDescription.textContent="You naturally inspire and guide others.";

break;

case "Critical Thinking":

playerTitle.textContent="🧠 The Strategist";

playerDescription.textContent="You analyse situations before making decisions.";

break;

default:

playerTitle.textContent="⏰ The Planner";

playerDescription.textContent="You organise your work efficiently and stay on schedule.";

}