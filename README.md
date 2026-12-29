QuizForge AI

An interactive, full-stack AI MCQ Quiz Generator powered by Java Spring Boot and the Google Gemini API. Enter any topic, pick a difficulty level, and watch the dynamic moodboard transform as QuizForge AI generates 10 tailored multiple-choice questions with instant scoring and detailed explanations.

Features

AI-Generated Quizzes: Dynamically creates 10-question MCQs on any topic across Easy, Medium, and Hard difficulties using the Gemini API with structured JSON schema output.

Dynamic Topic-Matched UI: Glassmorphic interface with Figma-style collage moodboard backgrounds, adaptive color palettes, and a Light/Dark mode toggle.

Interactive Gameplay & Review: Real-time progress bar, instant answer feedback with explanations, live score tracking, confetti celebrations, and a complete post-quiz answer breakdown.

BYOK (Bring Your Own Key): Supports user-supplied free Gemini API keys right in the UI (saved locally in localStorage), keeping distribution safe and key-less.

Standalone Windows .exe Packaging: Bundles the frontend, Spring Boot backend, and Java runtime into a single shareable desktop app using Maven and jpackage.

Tech Stack

Backend: Java 17, Spring Boot 3, Maven, Jackson

Frontend: HTML5, CSS3, Vanilla JavaScript

AI Integration: Google Gemini API (gemini-3-flash-preview)

Packaging: jpackage (Windows app-image / .exe)

Project Structure

QuizForgeAI/
├── pom.xml
└── src/
    └── main/
        ├── java/
        │   └── com/
        │       └── quizforge/
        │           ├── QuizForgeApplication.java
        │           └── controller/
        │               └── QuizController.java
        └── resources/
            └── static/
                ├── index.html
                ├── styles.css
                └── app.js


Prerequisites

Java 17+ (includes jpackage)

Maven

A free Gemini API key from Google AI Studio (no credit card required)

Running Locally

Clone the repository:

git clone https://github.com/DivyanshJain777/QuizForge-AI.git
cd QuizForgeAI


Build the project:

mvn clean package -DskipTests


Run the application:

java -jar target/quizforge-backend-1.0.0.jar


Open in your browser:
Navigate to http://localhost:8080, paste your free Gemini API key into the setup field, choose a topic & difficulty, and start your quiz!

(Optional: You can also set GEMINI_API_KEY as an environment variable instead of pasting it in the UI.)

Packaging as a Windows .exe

Generate a standalone Windows app bundle (includes a bundled Java runtime, so recipients do not need Java installed):

jpackage --input target --name QuizForgeAI --main-jar quizforge-backend-1.0.0.jar --type app-image --dest dist


Then run .\dist\QuizForgeAI\QuizForgeAI.exe and open http://localhost:8080.

Security & Free Tier Note

Never hardcode your personal API key in source code before pushing to GitHub or sharing the .exe.

As long as your Google AI Studio project has no billing account linked, usage stays completely free—if you hit the free rate limit, requests simply pause until the quota resets.
