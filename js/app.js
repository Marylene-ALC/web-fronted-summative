/* ===========================================================
   MOBILE NAVIGATION

   Opens and closes the hamburger menu.
=========================================================== */

const hamburger = document.getElementById("hamburger");

const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* ==========================================================
   THEME TOGGLE
========================================================== */

const themeToggle =
    document.getElementById("themeToggle");


/*
   Restore the previously selected theme.
*/
const savedTheme =
    localStorage.getItem("skillQuestTheme");


if (savedTheme === "light") {

    document.body.classList.add(
        "light-theme"
    );

}


/*
   Toggle between dark and light mode.
*/
if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "light-theme"
            );


            const lightThemeActive =
                document.body.classList.contains(
                    "light-theme"
                );


            localStorage.setItem(
                "skillQuestTheme",
                lightThemeActive
                    ? "light"
                    : "dark"
            );

        }
    );

}

/* ==========================================================
   RESULTS NAVIGATION
========================================================== */

const resultsNavItem =
    document.getElementById("resultsNavItem");


/*
   Check whether the player has completed the quiz.
*/
const skillQuestCompleted =
    localStorage.getItem("skillQuestCompleted");


/*
   Only reveal Results after quiz completion.
*/
if (
    resultsNavItem &&
    skillQuestCompleted === "true"
) {

    resultsNavItem.classList.remove(
        "results-nav-hidden"
    );

}