# Learnly — SDG 4: Quality Education

Learnly is a responsive learning-support prototype. It creates a seven-day study roadmap from a learner's subject, level, goal and available daily time. Its tutor endpoint can call the Hugging Face Inference API when configured.

## Technology stack
- Front end: HTML5, CSS3, JavaScript
- Back end: Node.js and Express
- AI/NLP: Hugging Face Inference API (requires your own token and an available model)
- Database: MongoDB/Mongoose (optional)

## Run locally
1. Install Node.js 18+ (Node 20 LTS recommended).
2. Open this folder in VS Code and open a terminal here.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your Hugging Face token to `HUGGINGFACE_API_TOKEN` in `.env`.
6. Run `npm start`, then visit `http://localhost:3000`.
7. Without a token, the app clearly runs in demo mode. With a valid token and accessible model, test the live AI tutor.

## Hugging Face setup
Create/manage a token at https://huggingface.co/settings/tokens. Keep it private in `.env`; never paste it into browser JavaScript, screenshots or GitHub. Restart the server after changing `.env`. The selected model/provider availability and account permissions may affect inference.

## Optional MongoDB
Add your connection string to `MONGODB_URI` in `.env`. Study-plan records are saved only when MongoDB connects successfully.

## API
- `GET /api/status` — server, database and AI configuration.
- `POST /api/plan` — generates a 7-day plan.
- `POST /api/chat` — Hugging Face response if configured; otherwise explicit demo response.

## Important status note
The AI integration is implemented in the server code but is **not active until you add a valid Hugging Face token and successfully test a response**. MongoDB is also optional. Do not claim either service is connected without evidence.

## GitHub
Create a public repository and upload the folder contents. Ensure `.env` is not uploaded. Add the repository URL to your capstone report.
