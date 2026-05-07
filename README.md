# FireSafe AI

**AI & Evidence-Based Early Fire Safety Audit Assistant for Buildings**

FireSafe AI is a web-based application that helps building owners, facility managers, and HSE professionals conduct quick fire protection assessments easily, structurally, and based on evidence.

## ⚠️ Problem Statement
Initial fire protection inspections for buildings require technical data, field evidence, legal basis, and professional interpretation. Many building owners lack a simple tool to determine fire risk levels and priority actions before conducting official technical audits. Unsystematic data collection makes technical evaluation difficult.

## 💡 Solution
FireSafe AI provides a user-friendly inspection form (guest mode), a rule-based scoring engine to calculate readiness, and an intelligent reporting UI to generate clean and print-ready *Executive Summaries*, *Technical Findings*, *Missing Data*, and *Owner Action Roadmaps*.

## ✨ Key Features
1. **Quick Check & Demo Mode**: Allows users to try assessment simulations without logging in.
2. **Evidence Mapping**: Records field evidence (photos/documents/floor plans) for verification.
3. **Fire Safety Readiness Score**: Calculates system readiness score (0-100) and risk classification algorithmically.
4. **Technical Finding Table**: Technical findings are presented with detailed status, evaluation, risk, confidence, and repair priority (P1-P4).
5. **Missing Data Detector**: Smartly reads data completeness and provides priority suggestions for document search/inspection.
6. **Action Roadmap**: Provides specific corrective action timing guides for building owners.

## 🛠 Tech Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite.
- **Data State**: Local React State (MVP version).
- **Deployment & Hosting**: Google Cloud Run / AI Studio Environment.

## 🧠 Rule-Based Scoring & Evaluation Concept
In this MVP phase, the system runs purely on the *frontend* using a **Rule-Based Scoring** scheme:
- Each component (Fire Extinguishers, Hydrants, Alarms, etc.) is given a predetermined risk weight indicator.
- The system evaluates user answers (Complete / Partial / Untested / Unknown / None) and the presence of physical evidence to determine priority Status and Confidence Level.
- For future roadmap versions, the JSON result from the rule engine will be processed by the **Gemini API** to generate more comprehensive, natural, and descriptive narrative annotations.

## ⚖️ Legal Basis & Disclaimer
Legal bases are displayed as general references:
- PP Number 16 Year 2021
- Permen PU Number 26/PRT/M/2008
- Permen PUPR Number 14/PRT/M/2017
- Internal pre-audit fire protection checklist

**Disclaimer**: This application is an EARLY evaluation tool. It does not replace building feasibility audits, hydrant/alarm technical testing, or formal SLF (Certificate of Worthiness) legal documents from technical assessors/Local Governments.

## 🚀 How to Run Locally

1. **Clone this repository**
   ```bash
   git clone <repo-url>
   cd firesafe-ai
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Run local development server**
   ```bash
   npm run dev
   ```
   The application will run at `http://localhost:5173` (or depending on Vite configuration).

## ☁️ Deployment to Google Cloud Run
1. In AI Studio, open the `package.json` file and make sure the `npm run build` script exists.
2. Using the Google Cloud CLI, run:
   ```bash
   gcloud run deploy firesafe-ai --source . --region asia-southeast1 --allow-unauthenticated
   ```

## 🎥 Demo Flow
1. Open the main page (Landing Page).
2. Click the **Try Demo: Industrial Building** button. The form will be auto-filled with sample factory data.
3. Navigate to the **Upload Evidence** section, add 1-2 evidence examples (e.g., "Hydrant" - "Location Note: Outside Factory").
4. Click **Analyze Fire Safety**.
5. View the Results Dashboard (Readiness Score, Completeness, Executive Summary).
6. Demo Table & Stacked Cards: If on Desktop, a neat table will appear. Try changing to mobile mode to see stacked cards.
7. Click the **PDF / Print** button to print it.

---
*Built with ❤️ via Google AI Studio using "Vibe Coding" instructions.*
