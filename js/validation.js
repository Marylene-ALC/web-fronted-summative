/* ==========================================================
   SKILLQUEST
   PLAYER REGISTRATION VALIDATION

   Description:
   Provides real-time validation for the player profile
   registration form on the SkillQuest landing page.

   Validation happens while the student types and when
   they leave an input field.
========================================================== */


/* ==========================================================
   GET FORM ELEMENTS
========================================================== */

const registrationForm =
    document.getElementById("registrationForm");

const fullName =
    document.getElementById("fullName");

const studentID =
    document.getElementById("studentID");

const email =
    document.getElementById("email");

const phone =
    document.getElementById("phone");

const formSuccess =
    document.getElementById("formSuccess");


/* ==========================================================
   GET ERROR MESSAGE ELEMENTS
========================================================== */

const fullNameError =
    document.getElementById("fullNameError");

const studentIDError =
    document.getElementById("studentIDError");

const emailError =
    document.getElementById("emailError");

const phoneError =
    document.getElementById("phoneError");


/* ==========================================================
   REGULAR EXPRESSIONS
========================================================== */

/*
   Full name pattern.

   Allows:
   - Letters
   - Spaces
   - Apostrophes
   - Hyphens

   Requires at least two name parts.

   Examples:
   Alex Morgan
   Jean-Pierre Louis
   Sarah O'Connor
*/
const fullNameRegex =
    /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[\s'-][A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;


/*
   Student ID pattern.

   Requires exactly 8 digits.

   Example:
   20261234

   We can change this later if your institution
   uses another official student ID format.
*/
const studentIDRegex =
    /^\d{8}$/;


/*
   Institutional BSE email pattern.

   Examples accepted:
   john.smith@bse.ac.mu
   student123@bse.ac.mu

   Only the institutional domain bse.ac.mu is accepted.
*/
const institutionalEmailRegex =
    /^[A-Za-z0-9._%+-]+@bse\.ac\.mu$/;


/*
   Mauritius mobile number.

   Requires:
   - Exactly 8 digits
   - First digit must be 5

   Example:
   51234567
*/
const phoneRegex =
    /^5\d{7}$/;


/* ==========================================================
   HELPER FUNCTION: VALID FIELD
========================================================== */

function showValid(input, errorElement) {

    /*
       Remove the invalid visual state.
    */
    input.classList.remove("is-invalid");


    /*
       Apply green validation state.
    */
    input.classList.add("is-valid");


    /*
       Clear the previous error message.
    */
    errorElement.textContent = "";

}


/* ==========================================================
   HELPER FUNCTION: INVALID FIELD
========================================================== */

function showInvalid(
    input,
    errorElement,
    message
) {

    /*
       Remove valid state.
    */
    input.classList.remove("is-valid");


    /*
       Apply invalid visual state.
    */
    input.classList.add("is-invalid");


    /*
       Display inline validation message.
    */
    errorElement.textContent = message;

}


/* ==========================================================
   VALIDATE FULL NAME
========================================================== */

function validateFullName() {

    const value =
        fullName.value.trim();


    /*
       Check for empty input.
    */
    if (value === "") {

        showInvalid(
            fullName,
            fullNameError,
            "Please enter your full name."
        );

        return false;

    }


    /*
       Check custom name regex.
    */
    if (!fullNameRegex.test(value)) {

        showInvalid(
            fullName,
            fullNameError,
            "Enter your first and last name using letters only."
        );

        return false;

    }


    showValid(
        fullName,
        fullNameError
    );

    return true;

}


/* ==========================================================
   VALIDATE STUDENT ID
========================================================== */

function validateStudentID() {

    const value =
        studentID.value.trim();


    if (value === "") {

        showInvalid(
            studentID,
            studentIDError,
            "Please enter your student ID."
        );

        return false;

    }


    if (!studentIDRegex.test(value)) {

        showInvalid(
            studentID,
            studentIDError,
            "Student ID must contain exactly 8 digits."
        );

        return false;

    }


    showValid(
        studentID,
        studentIDError
    );

    return true;

}


/* ==========================================================
   VALIDATE BSE EMAIL
========================================================== */

function validateEmail() {

    const value =
        email.value.trim();


    if (value === "") {

        showInvalid(
            email,
            emailError,
            "Please enter your  email."
        );

        return false;

    }


    if (!institutionalEmailRegex.test(value)) {

        showInvalid(
            email,
            emailError,
            "Use your BSE email ending in @bse.ac.mu."
        );

        return false;

    }


    showValid(
        email,
        emailError
    );

    return true;

}


/* ==========================================================
   VALIDATE PHONE NUMBER
========================================================== */

function validatePhone() {

    const value =
        phone.value.trim();


    if (value === "") {

        showInvalid(
            phone,
            phoneError,
            "Please enter your phone number."
        );

        return false;

    }


    if (!phoneRegex.test(value)) {

        showInvalid(
            phone,
            phoneError,
            "Enter an 8-digit mobile number beginning with 5."
        );

        return false;

    }


    showValid(
        phone,
        phoneError
    );

    return true;

}


/* ==========================================================
   REAL-TIME INPUT VALIDATION
========================================================== */

/*
   Validate while the student types.

   This creates instant visual feedback instead of
   waiting until form submission.
*/

fullName.addEventListener(
    "input",
    validateFullName
);

studentID.addEventListener(
    "input",
    validateStudentID
);

email.addEventListener(
    "input",
    validateEmail
);

phone.addEventListener(
    "input",
    validatePhone
);


/* ==========================================================
   BLUR VALIDATION
========================================================== */

/*
   Validate again whenever the student leaves a field.
*/

fullName.addEventListener(
    "blur",
    validateFullName
);

studentID.addEventListener(
    "blur",
    validateStudentID
);

email.addEventListener(
    "blur",
    validateEmail
);

phone.addEventListener(
    "blur",
    validatePhone
);


/* ==========================================================
   FORM SUBMISSION
========================================================== */

registrationForm.addEventListener(
    "submit",
    function (event) {

        /*
           Prevent normal browser form submission.
        */
        event.preventDefault();


        /*
           Validate every field before allowing the
           player into SkillQuest.
        */
        const nameValid =
            validateFullName();

        const idValid =
            validateStudentID();

        const emailValid =
            validateEmail();

        const phoneValid =
            validatePhone();


        /*
           Stop submission if at least one field is invalid.
        */
        if (
            !nameValid ||
            !idValid ||
            !emailValid ||
            !phoneValid
        ) {

            formSuccess.textContent = "";

            return;

        }


        /* ==================================================
           SAVE PLAYER INFORMATION
        ================================================== */

        /*
           Store player information in Local Storage.

           This allows other pages such as Results to
           retrieve the student's information.
        */

        localStorage.setItem(
            "playerName",
            fullName.value.trim()
        );

        localStorage.setItem(
            "studentID",
            studentID.value.trim()
        );

        localStorage.setItem(
            "playerEmail",
            email.value.trim()
        );

        localStorage.setItem(
            "playerPhone",
            phone.value.trim()
        );


        /* ==================================================
           SUCCESS FEEDBACK
        ================================================== */

        formSuccess.textContent =
            "✓ Player profile verified. Launching SkillQuest...";


        /*
           Wait briefly so the student can see the
           success state before entering the quiz.
        */
        setTimeout(
            function () {

                window.location.href =
                    "quiz.html";

            },
            1000
        );

    }
);