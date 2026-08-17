# SkillQuest

### Every Challenge Reveals Your Strength

SkillQuest is an interactive, game-inspired soft skills assessment designed for incoming university students. Instead of presenting users with a traditional questionnaire, SkillQuest transforms the assessment process into a series of interactive missions based on situations students may experience during university life.

Players complete challenges involving communication, leadership, critical thinking, and time management while earning points and progressing through the SkillQuest adventure.

The application combines responsive web design, JavaScript interactivity, multimedia challenges, form validation, scoring logic, local storage, and Canvas-based results visualization to create an engaging assessment experience.

---

## Project Overview

Starting university involves more than academic knowledge. Students are also expected to communicate effectively, manage their time, solve problems, collaborate with others, and sometimes take leadership roles.

SkillQuest was created to explore these abilities through an interactive experience.

Rather than asking users to simply rate themselves, the application presents realistic university scenarios and asks the player to make decisions.

Each decision contributes points toward different soft-skill categories.

At the end of the assessment, the player's results are calculated and presented through a visual skill profile.

---

## Objectives

The main objectives of SkillQuest are to:

- Create an engaging alternative to a traditional soft-skills questionnaire.
- Introduce students to common university situations.
- Assess different soft skills through scenario-based decisions.
- Provide immediate and interactive user experiences.
- Use gamification to encourage participation.
- Present results visually instead of relying only on text.
- Demonstrate modern front-end web development techniques.
- Provide a responsive experience across desktop, tablet, and mobile devices.

---

## Skills Assessed

SkillQuest currently focuses on four main soft-skill areas.

### Communication

Measures how confidently and effectively the player communicates, participates in discussions, presents ideas, and responds to others.

### Leadership

Explores how the player approaches responsibility, teamwork, decision-making, and group coordination.

### Critical Thinking

Evaluates how the player responds to problems, unexpected situations, and collaborative challenges.

### Time Management

Examines how the player prioritizes responsibilities and manages academic workload.

---

# Game Structure

The assessment contains **8 missions**.

Each mission represents a different situation that a university student could encounter.

## Missions 1–6: Scenario Questions

The first six missions use multiple-choice scenarios.

Players select the response that best represents how they would react to the situation.

Each response has a different point value.

Examples of scenarios include:

- Meeting new students.
- Working on a group assignment.
- Handling an unexpected academic problem.
- Managing several assignment deadlines.
- Presenting work to a class.
- Taking responsibility within a team.

---

## Mission 7: Interactive Hotspot

Mission 7 introduces an interactive image challenge.

Instead of selecting a traditional answer button, the player interacts directly with an image and selects the appropriate location.

This mission demonstrates:

- Image-based interaction.
- JavaScript event handling.
- Visual feedback.
- Interactive scoring.
- Dynamic mission progression.

---

## Mission 8: Interactive Video Scenario

The final mission uses an HTML5 video scenario.

During the video, playback pauses automatically at a programmed decision point.

The player must then choose how they would respond to the situation.

After the decision:

1. The response is recorded.
2. Points are awarded.
3. The video continues.
4. The assessment is completed.
5. The player's results are prepared.

This creates a more immersive final challenge than a standard multiple-choice question.

---

# Game Features

SkillQuest includes several game-inspired features.

### Mission Progress

A progress bar shows how far the player has progressed through the assessment.

### XP and Scoring

Player decisions contribute points toward their overall score and individual skill categories.

### Countdown Timer

Players have a limited amount of time to complete the assessment.

The timer changes state as time becomes limited, creating additional urgency.

If the timer reaches zero, the assessment ends and the available results are processed.

### Interactive Media

SkillQuest uses both image and video interaction instead of relying entirely on text questions.

### Results Unlocking

The Results navigation option is hidden before the assessment is completed.

Once SkillQuest has been completed, the application stores the completion state and unlocks access to the Results section.

### Persistent Browser Data

The application uses `localStorage` to preserve important information such as:

- Player information.
- Scores.
- Skill results.
- Quiz completion state.
- Theme preference.

This allows information to remain available while navigating between pages.

---

# Results System

After completing SkillQuest, the player's scores are processed and displayed on the Results page.

The application evaluates the player's performance across the different skill categories.

Results are visualized using the HTML5 Canvas API, allowing the player to see a graphical representation of their skill profile.

The Results page is intended to help players identify their strongest areas rather than simply displaying a final number.

---

# Light and Dark Themes

SkillQuest supports two visual themes.

## Dark Theme

The default theme uses a dark game-inspired interface with purple and cyan accents.

## Light Theme

Users can switch to a lighter blue variation while maintaining the same SkillQuest visual identity.

The selected theme is stored using `localStorage`, allowing the preference to remain active while navigating between pages.

---

# Responsive Design

SkillQuest was designed using a mobile-first-aware responsive approach.

The interface adapts to:

- Desktop computers.
- Laptops.
- Tablets.
- Mobile phones.

Responsive features include:

- Flexible layouts.
- Responsive cards.
- Mobile-friendly forms.
- Responsive quiz answers.
- Responsive video.
- Responsive image hotspot.
- Flexible developer profile.
- Mobile navigation.
- Hamburger menu.
- Theme controls within the mobile navigation.

CSS media queries are used to adjust layouts for smaller screens.

---

# Form Validation

SkillQuest includes client-side JavaScript validation.

Validation is used on areas such as:

- Player registration.
- Contact form.

The forms check information such as:

- Name.
- Student ID.
- Email address.
- Phone number.
- Message content.

Visual validation states provide feedback when information is valid or invalid.

Submission controls can remain disabled until required information has been entered correctly.

---

# Pages

## Home

`index.html`

The main landing page introduces SkillQuest, explains the purpose of the application, presents its features, allows the player to create a profile, and introduces the developer.

---

## About

`about.html`

Provides additional information about SkillQuest, its purpose, and the concept behind the project.

---

## Play

`quiz.html`

Contains the main SkillQuest assessment.

This page includes:

- Mission questions.
- Answer controls.
- Progress tracking.
- XP information.
- Countdown timer.
- Interactive hotspot mission.
- Interactive video mission.

---

## Results

`results.html`

Displays the player's completed SkillQuest profile and visual results.

The Results navigation option is designed to become available after completion of the assessment.

---

## Contact

`contact.html`

Allows users to provide feedback about their SkillQuest experience.

The page includes:

- Name validation.
- Email validation.
- Phone validation.
- Message validation.
- Feedback submission.
- Star rating.

---

# Technologies Used

SkillQuest was developed using core front-end web technologies.

## HTML5

Used to create the structure and semantic content of the application.

Features include:

- Navigation.
- Forms.
- Video.
- Images.
- Buttons.
- Canvas.
- Semantic page sections.

## CSS3

Used for the visual design and responsive layout.

Features include:

- CSS variables.
- Grid.
- Flexbox.
- Media queries.
- Responsive layouts.
- Hover states.
- Animations.
- Theme switching.
- Form validation states.
- Game-style cards and interfaces.

## JavaScript

JavaScript provides the application's main interactive behaviour.

It is used for:

- Quiz progression.
- Dynamic question generation.
- Scoring.
- Timer functionality.
- Form validation.
- Theme switching.
- Mobile navigation.
- Interactive hotspot behaviour.
- Video decision events.
- Results processing.
- Canvas visualization.
- Browser local storage.

## HTML5 Canvas

Canvas is used to generate graphical representations of the player's results.

## HTML5 Video

HTML5 video is used for the interactive final mission.

## Local Storage

Browser `localStorage` is used to preserve application state and player information between pages.

---

# Project Structure

```text
SkillQuest/
│
├── index.html
├── about.html
├── quiz.html
├── results.html
├── contact.html
├── README.md
│
├── css/
│   ├── style.css
│   └── animations.css
│
├── js/
│   ├── app.js
│   ├── validation.js
│   ├── contact.js
│   ├── quiz.js
│   ├── scoring.js
│   ├── timer.js
│   └── media.js
│
├── images/
│   └── campus-map.jpg
│
└── videos/
    └── mission8.mp4
```

---

# JavaScript Architecture

The JavaScript functionality is separated into multiple files to keep different responsibilities organized.

### `app.js`

Handles application-wide functionality such as:

- Navigation.
- Hamburger menu.
- Theme switching.
- Theme persistence.
- Results navigation visibility.

### `validation.js`

Handles validation for player registration information.

### `contact.js`

Controls the Contact page validation, feedback behaviour, and rating interactions.

### `quiz.js`

Contains:

- Mission information.
- Quiz progression.
- Dynamic answer generation.
- Mission switching.
- Progress updates.
- Overall player score.

### `scoring.js`

Handles skill-category scoring and final score processing.

### `timer.js`

Controls the countdown timer and timeout behaviour.

### `media.js`

Controls interactive multimedia missions, including:

- Mission 7 image hotspot.
- Mission 8 video scenario.
- Video decision point.
- Final mission completion.

---

# How to Run the Project

SkillQuest is a front-end web application and does not currently require a backend server.

## Option 1: Open Locally

Clone or download the project and open:

```text
index.html
```

in a modern web browser.

## Option 2: Visual Studio Code Live Server

For the best development experience:

1. Open the SkillQuest project folder in Visual Studio Code.
2. Install the Live Server extension if necessary.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. SkillQuest will open in the browser.

A local development address may look similar to:

```text
http://127.0.0.1:5500/
```

---

# Browser Requirements

SkillQuest is intended for modern browsers supporting:

- HTML5.
- CSS Grid.
- Flexbox.
- CSS custom properties.
- JavaScript ES6 features.
- Local Storage.
- HTML5 Canvas.
- HTML5 Video.

Recommended browsers include recent versions of:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

---

# User Journey

The intended application flow is:

```text
Home
  ↓
Create Player Profile
  ↓
Start Adventure
  ↓
Mission 1
  ↓
Mission 2
  ↓
Mission 3
  ↓
Mission 4
  ↓
Mission 5
  ↓
Mission 6
  ↓
Mission 7
Interactive Hotspot
  ↓
Mission 8
Interactive Video
  ↓
Assessment Completed
  ↓
Results Unlocked
  ↓
Skill Profile
```

---

# Accessibility Considerations

The project includes several accessibility-oriented features, including:

- Semantic HTML elements.
- Form labels.
- Alternative text for images.
- Accessible button elements.
- Keyboard focus states.
- Responsive text and controls.
- Reduced-motion support.
- High-contrast dark and light themes.
- Mobile-friendly interactive controls.

Further accessibility testing and improvement can be performed in future versions.

---

# Design Philosophy

SkillQuest combines educational assessment with elements commonly associated with games.

The interface uses:

- Mission-based progression.
- XP.
- Progress indicators.
- Countdown pressure.
- Interactive challenges.
- Visual feedback.
- Multimedia.
- Unlockable results.

The intention is not to create a traditional video game, but to make the assessment experience more engaging and memorable.

---

# Future Improvements

Possible future versions of SkillQuest could include:

- User accounts.
- Database integration.
- Backend authentication.
- Cloud-based result storage.
- Additional missions.
- Randomized mission questions.
- Difficulty levels.
- Achievement badges.
- Sound effects.
- Background music controls.
- More interactive video scenarios.
- Additional image challenges.
- Animated XP rewards.
- Leaderboards.
- Downloadable result reports.
- Result sharing.
- Lecturer or administrator dashboards.
- Improved accessibility testing.
- More detailed skill analytics.
- Progressive Web App support.

---

# Current Limitations

The current version is primarily a front-end implementation.

Because browser `localStorage` is used, player information and results are stored locally on the user's device rather than in a centralized database.

Clearing browser storage may therefore remove saved application data.

A future version could introduce a backend and database for persistent user accounts and result storage.

---

# Development

SkillQuest was designed and developed as a software engineering project focused on combining:

- Front-end development.
- Responsive web design.
- JavaScript programming.
- User interaction.
- Form validation.
- Multimedia.
- Gamification.
- Data visualization.
- User experience design.

---

# Developer

**Your Name**

Bachelor of Software Engineering

GitHub: Add your GitHub profile URL here.

---

# License

This project was created for educational and academic purposes.

Unless otherwise stated, the project source code and original SkillQuest content remain the property of the developer.

---

# Acknowledgements

SkillQuest was developed using standard web technologies and modern browser APIs.

Special consideration was given to creating an experience that demonstrates how traditional assessments can be transformed through interaction, responsive design, multimedia, and gamification.

---

## SkillQuest

**Every Challenge Reveals Your Strength.**