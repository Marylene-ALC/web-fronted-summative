/* ==========================================================
   SKILLQUEST
   CONTACT FORM VALIDATION

   Description:
   Provides real-time inline validation for the contact
   and feedback form.

   The Send Feedback button remains disabled until all
   required fields contain valid information.
========================================================== */


/* ==========================================================
   FORM ELEMENTS
========================================================== */

const contactForm =
    document.getElementById("contactForm");

const contactName =
    document.getElementById("contactName");

const contactEmail =
    document.getElementById("contactEmail");

const contactPhone =
    document.getElementById("contactPhone");

const message =
    document.getElementById("message");

const feedbackSubmit =
    document.getElementById("feedbackSubmit");

const contactSuccess =
    document.getElementById("contactSuccess");


/* ==========================================================
   ERROR MESSAGE ELEMENTS
========================================================== */

const contactNameError =
    document.getElementById("contactNameError");

const contactEmailError =
    document.getElementById("contactEmailError");

const contactPhoneError =
    document.getElementById("contactPhoneError");

const messageError =
    document.getElementById("messageError");


/* ==========================================================
   REGULAR EXPRESSIONS
========================================================== */

/*
   Name:
   Allows letters, spaces, apostrophes and hyphens.

   Examples:
   Alex Morgan
   Jean-Pierre Louis
   O'Connor
*/
const nameRegex =
    /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[\s'-][A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;


/*
   Standard email format.
*/
const emailRegex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;


/*
   Mauritius-style mobile number:
   exactly 8 digits and begins with 5.

   Example:
   51234567
*/
const phoneRegex =
    /^5\d{7}$/;


/* ==========================================================
   HELPER FUNCTIONS
========================================================== */

/*
   Marks an input as valid.
*/
function setValid(input, errorElement) {

    input.classList.remove("is-invalid");

    input.classList.add("is-valid");

    errorElement.textContent = "";

}


/*
   Marks an input as invalid and displays an inline message.
*/
function setInvalid(
    input,
    errorElement,
    messageText
) {

    input.classList.remove("is-valid");

    input.classList.add("is-invalid");

    errorElement.textContent =
        messageText;

}


/* ==========================================================
   NAME VALIDATION
========================================================== */

function validateContactName() {

    const value =
        contactName.value.trim();


    if (value === "") {

        setInvalid(
            contactName,
            contactNameError,
            "Please enter your name."
        );

        return false;

    }


    if (!nameRegex.test(value)) {

        setInvalid(
            contactName,
            contactNameError,
            "Enter at least two name parts using letters only."
        );

        return false;

    }


    setValid(
        contactName,
        contactNameError
    );

    return true;

}


/* ==========================================================
   EMAIL VALIDATION
========================================================== */

function validateContactEmail() {

    const value =
        contactEmail.value.trim();


    if (value === "") {

        setInvalid(
            contactEmail,
            contactEmailError,
            "Please enter your email address."
        );

        return false;

    }


    if (!emailRegex.test(value)) {

        setInvalid(
            contactEmail,
            contactEmailError,
            "Please enter a valid email address."
        );

        return false;

    }


    setValid(
        contactEmail,
        contactEmailError
    );

    return true;

}


/* ==========================================================
   PHONE VALIDATION
========================================================== */

function validateContactPhone() {

    const value =
        contactPhone.value.trim();


    if (value === "") {

        setInvalid(
            contactPhone,
            contactPhoneError,
            "Please enter your phone number."
        );

        return false;

    }


    if (!phoneRegex.test(value)) {

        setInvalid(
            contactPhone,
            contactPhoneError,
            "Phone number must contain 8 digits and begin with 5."
        );

        return false;

    }


    setValid(
        contactPhone,
        contactPhoneError
    );

    return true;

}


/* ==========================================================
   MESSAGE VALIDATION
========================================================== */

function validateMessage() {

    const value =
        message.value.trim();


    if (value === "") {

        setInvalid(
            message,
            messageError,
            "Please enter your feedback."
        );

        return false;

    }


    if (value.length < 20) {

        setInvalid(
            message,
            messageError,
            "Your message must contain at least 20 characters."
        );

        return false;

    }


    setValid(
        message,
        messageError
    );

    return true;

}


/* ==========================================================
   CHECK ENTIRE FORM
========================================================== */

function updateSubmitButton() {

    /*
       We check the values directly here rather than
       triggering all error messages every time.
    */

    const nameValid =
        nameRegex.test(
            contactName.value.trim()
        );

    const emailValid =
        emailRegex.test(
            contactEmail.value.trim()
        );

    const phoneValid =
        phoneRegex.test(
            contactPhone.value.trim()
        );

    const messageValid =
        message.value.trim().length >= 20;


    /*
       Button is enabled only when every requirement
       evaluates to true.
    */
    const formValid =
        nameValid &&
        emailValid &&
        phoneValid &&
        messageValid;


    feedbackSubmit.disabled =
        !formValid;

}


/* ==========================================================
   REAL-TIME EVENT LISTENERS
========================================================== */

/*
   Name validates while the user types.
*/
contactName.addEventListener(
    "input",
    function () {

        validateContactName();

        updateSubmitButton();

    }
);


/*
   Email validates while typing.
*/
contactEmail.addEventListener(
    "input",
    function () {

        validateContactEmail();

        updateSubmitButton();

    }
);


/*
   Phone validates while typing.
*/
contactPhone.addEventListener(
    "input",
    function () {

        validateContactPhone();

        updateSubmitButton();

    }
);


/*
   Message validates while typing.
*/
message.addEventListener(
    "input",
    function () {

        validateMessage();

        updateSubmitButton();

    }
);


/* ==========================================================
   BLUR VALIDATION
========================================================== */

/*
   blur also validates when the user leaves a field.
*/
contactName.addEventListener(
    "blur",
    validateContactName
);

contactEmail.addEventListener(
    "blur",
    validateContactEmail
);

contactPhone.addEventListener(
    "blur",
    validateContactPhone
);

message.addEventListener(
    "blur",
    validateMessage
);


/* ==========================================================
   FORM SUBMISSION
========================================================== */

contactForm.addEventListener(
    "submit",
    function (event) {

        /*
           Prevent normal browser submission because
           SkillQuest currently operates client-side.
        */
        event.preventDefault();


        /*
           Run every validator one final time.
        */
        const nameValid =
            validateContactName();

        const emailValid =
            validateContactEmail();

        const phoneValid =
            validateContactPhone();

        const messageValid =
            validateMessage();


        /*
           Stop if anything is invalid.
        */
        if (
            !nameValid ||
            !emailValid ||
            !phoneValid ||
            !messageValid
        ) {

            return;

        }


        /*
           Display success feedback directly on the page.
        */
        contactSuccess.textContent =
            "✓ Feedback submitted successfully. Thank you for completing the debrief!";


        /*
           Reset form after successful submission.
        */
        contactForm.reset();


        /*
           Remove validation colours after reset.
        */
        [
            contactName,
            contactEmail,
            contactPhone,
            message
        ].forEach(function (field) {

            field.classList.remove(
                "is-valid",
                "is-invalid"
            );

        });


        /*
           Disable the button again because the form
           is now empty.
        */
        feedbackSubmit.disabled = true;

    }
);