# Emotional Intelligence (EQ) Assessment

A web-based Emotional Intelligence assessment interface that generates instant results upon completion. It identifies your **dominant emotional style** (and any close blend) from a 35-item questionnaire.

## Features

- **Welcome Screen** - Assessment overview with privacy info
- **35-Question Test** - Likert-scale responses across 7 style groups
- **Instant Results** - Dominant style, close-blend detection, and a per-style breakdown
- **Responsive Design** - Works on desktop and mobile

## Style Groups

| Group | Style | Questions |
|-------|-------|-----------|
| A | Precision & Improvement | 1–5 |
| B | Support & Care | 6–10 |
| C | Achievement & Recognition | 11–15 |
| D | Creativity & Individuality | 16–20 |
| E | Optimism & Freedom | 21–23 |
| F | Assertiveness & Leadership | 24–28 |
| G | Harmony & Peacekeeping | 29–35 |

## Scoring

Based on the questionnaire's scoring key:

1. Answer each question on a 5-point Likert scale (1 = Strongly Disagree → 5 = Strongly Agree).
2. Add up the points for each group.
3. The group scored **highest** is the **dominant style**.
4. A **close second** (within 10% of the top) suggests a **blend** of two styles.

There is no reverse-scoring.

> **Note on group sizes:** the groups contain different numbers of questions
> (3 to 7). To compare them fairly, styles are ranked by each group's
> **percentage of its own maximum** (`total / max`) rather than by raw total,
> which would favor larger groups. The raw point totals are still shown.

## How It Works

1. Click **Begin Assessment** on the welcome screen
2. Answer 35 questions using a 5-point Likert scale
3. View your instant results with:
   - Your dominant style + description
   - A blend note if a second style is close behind
   - A ranked breakdown of all 7 styles with point totals

## Usage

Open `index.html` in any modern web browser. No build tools or server required.

## File Structure

```
index.html       - Main HTML with three-screen layout (welcome/test/results)
styles.css       - Dark theme styling with animations and responsive design
eq-data.js       - Style groups, questions, and Likert-scale options
eq-engine.js     - Scoring engine (per-group totals, dominant style + blend)
eq-app.js        - Application controller (state, events, screen transitions)
```

## Customizing Questions

Edit the `EQ_QUESTIONS` array in `eq-data.js`. Each question has:
```javascript
{ text: 'Your question text here', category: 'harmony' }
```

Valid categories: `precision`, `support`, `achievement`, `creativity`, `optimism`, `assertiveness`, `harmony`
