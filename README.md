# Codex – Online Course Platform

Codex is the front end of an online course website. Visitors can browse courses, search for one, read its details and create a student account.

This project was created by **Mahmoud Fituri** and **Ahmed Ghellali** for a web design course, to practice HTML, CSS and JavaScript. It uses no frameworks or libraries.

## Features

- **Home page:** shows 10 courses with their instructor, rating, length and price.
- **Search:** filters the courses by any text on the card, such as the course name or instructor, while you type.
- **Course details:** five courses have their own page with a price card, learning goals, course content and requirements.
- **Student accounts:** sign up, sign in and sign out, with a clear error message under each field.
- **Responsive design:** the layout adapts to computers, tablets and phones.

## Run the project

There is nothing to install.

1. Download the project, or clone it:

   ```
   git clone https://github.com/ghellaliahmed-coder/Codex-CoursePlatform
   ```

2. Open `index.html` in your browser.

You can also use the Live Server extension in VS Code, which reloads the page when you save a file. The course images come from Unsplash, so they need an internet connection.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Home page with the search box and course list |
| `signin.html` | Sign-in page |
| `signup.html` | Sign-up page |
| `course.html` | Details: Complete Web Development Bootcamp |
| `course-python.html` | Details: Python Programming for Beginners |
| `course-data-analysis.html` | Details: Data Analysis with Python |
| `course-ui-ux.html` | Details: UI/UX Design Fundamentals |
| `course-java.html` | Details: Java Programming Masterclass |
| `styles.css` | Styles for all pages |
| `app.js` | Course list and search |
| `auth.js` | Sign up, sign in and sign out |

## How it works

- **Course cards:** the courses are stored in an array at the top of `app.js`. JavaScript turns each one into a card on the home page.
- **Accounts:** `auth.js` checks the form, then saves the account in the browser with `localStorage`. Passwords are saved as a salted hash, not as plain text.
- **Course content list:** it uses the HTML `<details>` and `<summary>` elements, so it opens and closes without JavaScript.
- **Layout:** the pages use Flexbox, CSS Grid and media queries. Shared colors and sizes are CSS variables at the top of `styles.css`.

### Add a course details page

1. Copy `course.html`, give it a new name and change its content.
2. In `app.js`, add the new file name as the last value of that course:

   ```js
   ["Course name", "Instructor", "4.7", "1,120", "22 hours · 14 sections", "$42.99", "image-id", "Image description", "course-new.html"]
   ```

## Current limits

This is a learning project, not a real store:

- There is no server or database. Accounts exist only in the browser where they were created, so do not use a real password.
- The courses, ratings and prices are sample data.
- The **Enroll now** button opens the sign-up page. There is no payment or enrollment yet.
- Five of the ten courses do not have a details page yet.
