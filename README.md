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
2. Compute each group's **average** answer, and your **overall average** across all questions.
3. Each group's **lean** = its average − your overall average (how far above/below your personal baseline).
4. The group with the highest lean is your **dominant style**; a close second suggests a **blend**.
5. If your answers are too uniform to show a real preference, no single style is named (a **balanced profile**).

There is no reverse-scoring.

> **Why relative (lean) scoring?** Most items are positively worded, so people
> tend to agree with almost everything. Ranking by raw totals then clusters all
> styles together and the largest group (Harmony, 7 questions) always wins on a
> tie-break. Centering each group on the respondent's own average removes that
> "agree with everything" bias, lets small groups win, and makes the result
> change meaningfully as answers change. Each group's percentage of its own
> maximum (`total / max`) is still shown for reference.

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
