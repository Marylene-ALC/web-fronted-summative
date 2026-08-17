/* ==========================================================
   SKILLQUEST
   CANVAS RADAR CHART

   Author: Your Name

   Description:
   Draws an animated radar chart using the HTML5
   Canvas 2D API to display the player's four
   soft skill scores.
========================================================== */


/* ==========================================================
   GET CANVAS
========================================================== */

const canvas = document.getElementById("radarCanvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    // Canvas centre
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Radius of chart
    const radius = 150;

    // Labels
    const labels = [
        "Communication",
        "Leadership",
        "Critical Thinking",
        "Time Management"
    ];

    // Scores from Local Storage
    const values = [

        Number(localStorage.getItem("communication")) || 0,

        Number(localStorage.getItem("leadership")) || 0,

        Number(localStorage.getItem("critical")) || 0,

        Number(localStorage.getItem("time")) || 0

    ];

    // Maximum possible score
    const maxScore = 40;

    // Animation variable
    let animationProgress = 0;

    /* ==========================================================
       DRAW CHART
    ========================================================== */

    function drawRadar(progress) {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw outer polygon
        ctx.beginPath();

        for (let i = 0; i < 4; i++) {

            const angle = (Math.PI * 2 / 4) * i - Math.PI / 2;

            const x = centerX + radius * Math.cos(angle);

            const y = centerY + radius * Math.sin(angle);

            if (i === 0) {

                ctx.moveTo(x, y);

            } else {

                ctx.lineTo(x, y);

            }

        }

        ctx.closePath();

        ctx.strokeStyle = "#6C63FF";

        ctx.lineWidth = 2;

        ctx.stroke();


        // Draw centre lines
        for (let i = 0; i < 4; i++) {

            const angle = (Math.PI * 2 / 4) * i - Math.PI / 2;

            ctx.beginPath();

            ctx.moveTo(centerX, centerY);

            ctx.lineTo(

                centerX + radius * Math.cos(angle),

                centerY + radius * Math.sin(angle)

            );

            ctx.strokeStyle = "#444";

            ctx.stroke();

        }


        // Draw player data
        ctx.beginPath();

        for (let i = 0; i < 4; i++) {

            const angle = (Math.PI * 2 / 4) * i - Math.PI / 2;

            const valueRadius = (values[i] / maxScore) * radius * progress;

            const x = centerX + valueRadius * Math.cos(angle);

            const y = centerY + valueRadius * Math.sin(angle);

            if (i === 0) {

                ctx.moveTo(x, y);

            } else {

                ctx.lineTo(x, y);

            }

        }

        ctx.closePath();

        ctx.fillStyle = "rgba(0,194,255,0.4)";

        ctx.fill();

        ctx.strokeStyle = "#00C2FF";

        ctx.lineWidth = 3;

        ctx.stroke();


        // Draw labels
        ctx.fillStyle = "white";

        ctx.font = "16px Poppins";

        for (let i = 0; i < 4; i++) {

            const angle = (Math.PI * 2 / 4) * i - Math.PI / 2;

            const x = centerX + (radius + 35) * Math.cos(angle);

            const y = centerY + (radius + 35) * Math.sin(angle);

            ctx.fillText(labels[i], x - 45, y);

        }

    }

    /* ==========================================================
       ANIMATION LOOP
    ========================================================== */

    function animate() {

        animationProgress += 0.02;

        if (animationProgress > 1) {

            animationProgress = 1;

        }

        drawRadar(animationProgress);

        if (animationProgress < 1) {

            requestAnimationFrame(animate);

        }

    }

    animate();

}