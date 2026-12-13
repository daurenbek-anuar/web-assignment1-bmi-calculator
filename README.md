# Assignment 1 – BMI Calculator (Node.js + Express)

**Name:** Daurenbek Anuar

**Group:** SE-2514

## Objective

The goal of this assignment was to learn how routing and HTTP requests work in Node.js. I made a small BMI calculator: the user types weight and height in a form, the server calculates BMI and shows the result with a category.

## How to run

```
npm install
npm start
```

Then open http://localhost:3000

## Project structure

```
bmi-backend/
  server.js
  routes/bmiRoutes.js
  utils/bmi.js
  public/index.html
  public/style.css
  public/script.js
```

I split the code into a few files so it's easier to read. `server.js` only starts the server, routes are in `routes`, and the BMI logic (validation, formula, category) is in `utils/bmi.js`.

## Steps

### Step 1 – Creating the project

First I checked that Node.js is installed (`node -v`). Then I made a folder and ran `npm init -y` and `npm install express`. I also added `"start": "node server.js"` to package.json so I can run it with `npm start`.

![Step 1](screenshots/step1.png)

### Step 2 – Express server

In `server.js` I created the express app and made it listen on port 3000. When it starts it prints the link in the console.

![Step 2](screenshots/step2.png)

### Step 3 – Middleware

I added `app.use(express.urlencoded({ extended: true }))`. Without it `req.body` is empty when the form is sent. I also used `express.static` for the public folder so the server gives the html, css and js files.

![Step 3](screenshots/step3.png)

### Step 4 – Routes

There are two routes:
- `GET /` – shows the form
- `POST /calculate-bmi` – takes weight and height from `req.body` and calculates BMI

On the server I check that both values are there, they are numbers and they are bigger than 0. If something is wrong the server sends status 400 and an error message. I also used `req.body || {}` because without it the server crashed when the request came without form data.

![Step 4](screenshots/step4.png)

### Step 5 – BMI result

Formula: BMI = weight (kg) / height² (m)

- Underweight: < 18.5
- Normal: 18.5 – 24.9
- Overweight: 25 – 29.9
- Obese: >= 30

In the code I used `< 25` and `< 30` instead of 24.9 and 29.9, because otherwise a value like 24.95 doesn't fit any category. The result page shows the BMI (1 decimal) and the category.

![Step 5 form](screenshots/step5-form.png)

![Step 5 result](screenshots/step5-result.png)

### Step 6 – Interface

The form is simple, I styled the inputs, button and layout in `style.css`. If you type a wrong value, `script.js` shows an alert before sending. The result has different colors: blue for underweight, green for normal, yellow for overweight and red for obese.

Underweight:

![Underweight](screenshots/step6-underweight.png)

Normal:

![Normal form](screenshots/step6-normal-form.png)

![Normal](screenshots/step6-normal.png)

Overweight:

![Overweight form](screenshots/step6-overweight-form.png)

![Overweight](screenshots/step6-overweight.png)

Obese:

![Obese](screenshots/step6-obese.png)

Wrong input:

![Wrong input](screenshots/step6-error.png)

## Use of AI

I used AI (Claude) while doing this assignment. AI made the frontend part (HTML/CSS) and also helped me with parts of the server code. I used AI and Google to understand things like `req` and `res`, `require`, `express.Router`, `express.urlencoded` and status codes. In some moments I also searched or asked about syntax, for example how to write a route, how to send a response or how to read data from the form. After that I went through all the code myself, ran it and tested it with different values.

## Summary

First I tried to understand the task itself. After that I started learning the things I needed to write this assignment. I searched for important information like what BMI is and how it is calculated, learned the syntax, and read the lecture to understand some terms like middleware and how it works.

Later I understood that it's better to learn the lecture first, so during the work, before continuing to the next part, I went back to the lecture and studied it.

From this assignment I learned how to create an Express server, how GET and POST routes work, why `express.urlencoded` is needed to read form data from `req.body`, and why validation should be done on the server and not only in the browser.
