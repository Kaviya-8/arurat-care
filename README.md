# Arurat Care – Healthcare Support Portal

A mini healthcare support web app built with **React** for the Arurat Care NGO internship assignment.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 18 |
| Styling | Pure CSS-in-JS (no external libraries) |
| AI Integration | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Deployment | Vercel |
| Fonts | Google Fonts – DM Serif Display + DM Sans |

---

## Features

### Forms
- **Patient Registration** – Collects patient name, age, gender, district, condition, urgency level, and contact details
- **Volunteer Sign-up** – Collects profession, skills, availability, and motivation
- **Contact Form** – General inquiries, partnership, and feedback

### AI Idea – FAQ Chatbot
An AI-powered chatbot built using the **Claude API** that:
- Answers questions about services, registration, volunteering, donations
- Provides quick-reply suggestion chips for common questions
- Shows typing animation while waiting for a response
- Handles medical emergencies by redirecting to 108

This is the **automation idea** for the assignment — instead of patients having to search through FAQs or wait for human support, the chatbot instantly answers common queries 24/7.

---

## NGO Use-Case

**Problem:** Patients in underserved areas often don't know what healthcare services are available or how to access them.

**Solution:** This portal provides:
1. A simple registration form so the NGO can collect patient/volunteer data
2. An AI chatbot that can answer FAQs instantly without staff involvement
3. A contact form for escalations, partnerships, and feedback

**Impact:** Reduces administrative load on NGO staff, improves patient onboarding experience, and makes healthcare access information available 24/7.

---

## Run Locally

```bash
npm install
npm start
```

App runs at `http://localhost:3000`

---

## Deployment (Vercel)

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project from GitHub
3. Vercel auto-detects React → click **Deploy**
4. Live URL will be generated instantly

---

## Assignment Checklist

- [x] Patient support / registration form
- [x] Volunteer registration form
- [x] Contact form
- [x] AI chatbot (Claude API) for FAQs
- [x] README with tech stack, AI idea, and NGO use-case
- [x] Deployable on Vercel
