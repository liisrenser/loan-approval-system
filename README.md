# Loan Decision Engine

A simple loan decision engine with a clean frontend interface that allows users to check if they qualify for a loan and what the best possible offer is.

The system evaluates loan requests based on personal code, loan amount, and loan period, and returns a decision along with the approved amount and period.

The project focuses on clear business logic, simple architecture, and separation between frontend and backend.


## Why I built this

This project was built as part of a technical assignment to demonstrate how a loan decision system could work.

The goal was not only to implement the logic, but also to clearly structure the solution and make the decision-making process understandable.

I approached this by:
- separating decision logic into its own module
- keeping the API simple and focused
- building a minimal frontend to test the system end-to-end

## Features

- Evaluate loan eligibility based on user input
- Hardcoded user segmentation (as required by the assignment)
- Automatic rejection for users with debt
- Credit scoring based on a simple formula
- Automatic calculation of the maximum approved loan amount
- Fallback to alternative loan periods if needed
- Input validation on both frontend and backend
- Clear result display for the user


## Decision Logic

User data is mocked using predefined personal codes:

- `49002010965` — debt (always rejected)
- `49002010976` — segment 1 (`creditModifier = 100`)
- `49002010987` — segment 2 (`creditModifier = 300`)
- `49002010998` — segment 3 (`creditModifier = 1000`)

### Scoring Formula
credit score = (creditModifier / loanAmount) * loanPeriod


- If score ≥ 1 → loan is approved
- If score < 1 → loan is rejected


## Loan Offer Strategy

The system determines the best loan offer using the following approach:

1. It first tries to find the **maximum approved amount within the selected loan period**
2. If no suitable amount is found, it searches across other periods (12–60 months)
3. Returns the best available:
   - approved amount
   - approved period

This ensures that:
- the user's selected period is respected when possible
- alternative options are provided if necessary


## Tech Stack

- Backend: Node.js (Express)
- Frontend: HTML, CSS, JavaScript


## Project Structure
```bash
project/
├── backend/
│ ├── server.js
│ └── decisionengine.js
├── frontend/
│ ├── index.html
│ ├── script.js
│ └── style.css
```

## Data Flow

1. User enters input in the frontend
2. Frontend sends a request to the backend (`/status`)
3. Backend:
   - validates input
   - retrieves user profile
   - applies decision logic
   - calculates best offer
4. Backend returns decision data
5. Frontend displays the result


## Getting Started

### Requirements

- Node.js installed
- Browser

### Installation

Clone the repository:
```bash
git clone https://github.com/your-username/loan-decision-engine.git
```

Navigate to the project:
```bash
cd loan-decision-engine\backend\user-api
```

Install dependencies:
```bash
npm install
```

Start the backend:
```bash
node server.js
```



## How to Use

1. Open `index.html` in your browser
2. Enter:
   - loan amount (2000–10000)
   - loan period (12–60 months)
   - personal code
3. Click **Arvuta**
4. View the decision result
