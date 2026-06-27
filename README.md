# Emotional Intelligence (EQ) Assessment

A web-based Emotional Intelligence assessment interface that generates instant test results upon completion.

## Features

- **Welcome Screen** - Assessment overview with privacy info
- **20-Question Test** - Likert-scale responses across 5 EQ categories
- **Instant Results** - Animated score circle, per-category breakdowns, personalized insights
- **Responsive Design** - Works on desktop and mobile

## EQ Categories

| Category | Description |
|----------|-------------|
| Self-Awareness | Recognizing and understanding your own emotions |
| Self-Regulation | Managing disruptive emotions and impulses |
| Motivation | Drive to achieve beyond expectations |
| Empathy | Understanding others' emotional makeup |
| Social Skills | Managing relationships and building networks |

## How It Works

1. Click **Begin Assessment** on the welcome screen
2. Answer 20 questions using a 5-point Likert scale (Strongly Disagree to Strongly Agree)
3. View your instant results with:
   - Overall EQ score (0-100)
   - Per-category percentage breakdowns
   - Score label (Developing / Emerging / Competent / Proficient / Exceptional)
   - Key insights highlighting strengths and growth areas

## Usage

Open `index.html` in any modern web browser. No build tools or server required.

## File Structure

```
index.html       - Main HTML with three-screen layout (welcome/test/results)
styles.css       - Dark theme styling with animations and responsive design
eq-data.js       - EQ categories, questions, and Likert-scale options
eq-engine.js     - Scoring engine (calculates per-category and overall scores)
eq-app.js        - Application controller (state, events, screen transitions)
```

## Customizing Questions

Edit the `EQ_QUESTIONS` array in `eq-data.js`. Each question has:
```javascript
{ text: 'Your question text here', category: 'self-awareness' }
```

Valid categories: `self-awareness`, `self-regulation`, `motivation`, `empathy`, `social-skills`
