# Learnly – AI-Powered Personalized Learning Platform

**Learnly** is an educational technology project developed under **SDG 4 – Quality Education**. It aims to make learning more accessible and structured through personalized study plans and an AI-powered chatbot tutor.

## Problem Statement

Every learner has different learning needs, goals, and learning speeds. A lack of structured guidance and personalized learning support can make independent learning challenging.

## Proposed Solution

Learnly provides a personalized learning experience by allowing users to:

- Generate customized 7-day study plans.
- Set their subject, current learning level, and study goal.
- Choose their available daily study time.
- Interact with a chatbot tutor for learning assistance.
- Follow a structured approach to self-paced learning.

## Key Features

- **Personalized Study Planner:** Creates a 7-day learning roadmap based on user inputs.
- **Chatbot Tutor:** Provides learning assistance through an interactive chat interface.
- **Responsive Interface:** Designed to work across different screen sizes.
- **AI Integration:** Supports Hugging Face model integration when configured with an API token.
- **Demo Mode:** Provides fallback tutor responses when live AI integration is not configured.

## Technology Stack

- Frontend: HTML5, CSS3, JavaScript
- Backend: Node.js, Express.js
- AI Integration: Hugging Face Inference API
- Database: MongoDB (optional configuration)

## Getting Started

### Prerequisites

- Node.js and npm installed
- Visual Studio Code or another code editor

### Installation

1. Clone the repository:

   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Open the project folder in your terminal.

3. Install dependencies:

   `npm install`

4. Start the application:

   `npm start`

5. Open your browser and visit:

   `http://localhost:3000`

### AI Configuration

To enable live AI responses, configure your Hugging Face API token in a local `.env` file using the provided `.env.example` as a guide.

Never upload your API token or `.env` file to GitHub.

MongoDB is optional and requires a valid connection URI.

## SDG Alignment

**SDG 4 – Quality Education**

Learnly supports the goal of inclusive and equitable quality education by encouraging structured, personalized, and self-paced learning.

## Future Scope

- User authentication and individual learner profiles.
- Progress tracking and learning analytics.
- Personalized recommendations based on learner performance.
- Expanded subject coverage and learning resources.
- Improved AI tutoring and multilingual support.

## Project Information

- Project: Learnly
- SDG: 4 – Quality Education
- Category: AI in Education / EdTech
- Developed as part of the Lenovo LEAP / Bharat Cares SDG project initiative.
