# 🏋️‍♂️ Gym AI – Personalized Workout Planner

Gym AI is a personal full-stack project that generates customized workout plans using AI. It focuses on solving a real-world problem — creating structured fitness routines based on individual goals, constraints, and availability.

---

## 🚀 Overview

This project was built to explore:

* AI-driven personalization
* Prompt engineering for structured outputs
* Full-stack TypeScript development
* Real-world problem solving in fitness planning

Instead of static templates, the app dynamically generates workout plans tailored to each user.

---

## ✨ Features

* 🎯 **Goal-Based Planning**

  * Weight loss, muscle gain, strength building, etc.

* 🏋️ **Equipment Awareness**

  * Generates plans based on available equipment (dumbbells, machines, etc.)

* ⚠️ **Injury Consideration**

  * Avoids exercises based on user limitations

* 📅 **Flexible Scheduling**

  * Custom plans based on:

    * Days per week
    * Minutes per session

* 🤖 **AI-Powered Plans**

  * Uses OpenRouter (NVIDIA models) to generate structured workout routines

* 🔁 **Regeneration**

  * Generate multiple variations of workout plans instantly

* 🎨 **Modern UI**

  * Built with React and Tailwind CSS

---

## 🛠️ Tech Stack

**Frontend**

* React
* Tailwind CSS
* TypeScript

**Backend**

* Node.js
* Prisma ORM
* Neon DB (PostgreSQL)
* TypeScript

**AI**

* OpenRouter (NVIDIA models)

---

## 🧠 How It Works

1. User provides onboarding inputs (goal, equipment, injuries, schedule)
2. Backend constructs a structured prompt
3. AI model generates a detailed workout plan
4. Plan is rendered on the frontend
5. User can regenerate alternative plans anytime

---

## Photos

<img width="1891" height="906" alt="front-one" src="https://github.com/user-attachments/assets/3dec33e7-788d-4f60-910d-d9146e523add" />

## UI (shadcn+react+ tailwind)

<img width="1887" height="891" alt="front-two" src="https://github.com/user-attachments/assets/8815307f-a1df-4413-8cf8-cb7930f9272e" />

<img width="1918" height="907" alt="front-auth" src="https://github.com/user-attachments/assets/8cef0d2e-eba3-4a6e-ad9d-84667b04f48e" />

## Auth(used Neon-Auth for easy and manageable authentication)

<img width="1887" height="891" alt="front-two" src="https://github.com/user-attachments/assets/f8f4df98-e881-45d9-ae9f-5c69d6a7d54a" />
<img width="1918" height="907" alt="front-auth" src="https://github.com/user-attachments/assets/1b05abba-6a4e-4f80-ac2d-4113f4623306" />

<img width="1897" height="902" alt="onboard" src="https://github.com/user-attachments/assets/4956b64c-db19-4dcb-892a-41025ecf7e4a" />

## Form(used react-hook-form and in-built(context-api) state management

<img width="1885" height="882" alt="plan-one" src="https://github.com/user-attachments/assets/adf14add-2aa8-4321-8108-714598ce67d7" />

## Created plan through openrouter api(used nvidia/nemotron-3-nano-30b-a3b:free)

<img width="1880" height="917" alt="plan-two" src="https://github.com/user-attachments/assets/2b4db85f-4844-4b1f-b4b4-9748b11a799e" />

## Prompt and schema generation was key to work here

<img width="1887" height="902" alt="plan-three" src="https://github.com/user-attachments/assets/8c34d0e6-4379-4981-8bd3-107980342e39" />


## 👨‍💻 Author

Karan Mehta
Full-stack developer focused on building practical, AI-powered applications
Contributions, suggestions, and ideas are always welcome! Feel free to open an issue or submit a pull request.

---

⭐ Feel free to explore the code and share feedback!
