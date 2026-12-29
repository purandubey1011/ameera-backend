# Ameera Contact API

The contact form API for the Ameera restaurant website. The website code is in [ameera-frontend](https://github.com/purandubey1011/ameera-frontend).

## Features

- Saves each message in MongoDB
- Email notification with Nodemailer

## Tech stack

Node.js, Express, MongoDB, Mongoose, Nodemailer

## Run it

Create a `.env` file with your own values for `PORT`, `MONGO_URL`, `EMAIL_USER`, `EMAIL_PASS`, then:

```bash
npm install
node src/app.js
```

## Route

`POST /api/v1/form/contact-us`

## About

I built this while working at Falverra.
