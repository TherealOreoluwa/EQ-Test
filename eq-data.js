/**
 * EQ Test – Question Data (35-item version)
 *
 * Each question belongs to one of 7 "style" groups and is answered on a
 * 5-point Likert scale (1 = Strongly Disagree → 5 = Strongly Agree).
 *
 * Scoring (per the questionnaire's scoring key):
 *   Add up the points for each group. The group with the highest total is
 *   the person's DOMINANT style. A close second total suggests a BLEND of
 *   two styles. There is no reverse-scoring.
 *
 * Style groups:
 *   A. Precision & Improvement      (Q1–5)
 *   B. Support & Care               (Q6–10)
 *   C. Achievement & Recognition    (Q11–15)
 *   D. Creativity & Individuality   (Q16–20)
 *   E. Optimism & Freedom           (Q21–23)
 *   F. Assertiveness & Leadership   (Q24–28)
 *   G. Harmony & Peacekeeping       (Q29–35)
 *
 * 35 questions total.
 */

var EQ_CATEGORIES = [
  {
    id: 'precision',
    letter: 'A',
    name: 'Precision & Improvement',
    color: '#6C63FF',
    icon: '🎯',
    description: 'You have a sharp eye for detail and a drive to refine and improve. You value accuracy, high standards, and making things run better.',
  },
  {
    id: 'support',
    letter: 'B',
    name: 'Support & Care',
    color: '#FF6584',
    icon: '💛',
    description: 'You are caring and attuned to others. You find real meaning in helping people and making those around you feel valued.',
  },
  {
    id: 'achievement',
    letter: 'C',
    name: 'Achievement & Recognition',
    color: '#4ADE80',
    icon: '🏆',
    description: 'You are driven and goal-oriented. Recognition and accomplishment motivate you, and you measure success by what you achieve.',
  },
  {
    id: 'creativity',
    letter: 'D',
    name: 'Creativity & Individuality',
    color: '#FBBF24',
    icon: '🎨',
    description: 'You are creative and individualistic. You value self-expression, originality, and work that reflects who you really are.',
  },
  {
    id: 'optimism',
    letter: 'E',
    name: 'Optimism & Freedom',
    color: '#38BDF8',
    icon: '☀️',
    description: 'You are optimistic and freedom-loving. You stay positive under pressure, seek new experiences, and thrive with autonomy.',
  },
  {
    id: 'assertiveness',
    letter: 'F',
    name: 'Assertiveness & Leadership',
    color: '#F472B6',
    icon: '⚡',
    description: 'You are assertive and confident. You take charge naturally, speak your mind, and are comfortable leading and using influence.',
  },
  {
    id: 'harmony',
    letter: 'G',
    name: 'Harmony & Peacekeeping',
    color: '#A78BFA',
    icon: '🕊️',
    description: 'You are a peacemaker who values harmony. You see multiple perspectives, mediate conflict, and prioritize relationships.',
  },
];

var EQ_OPTIONS = [
  { label: 'Strongly Disagree', value: 1 },
  { label: 'Disagree', value: 2 },
  { label: 'Neutral', value: 3 },
  { label: 'Agree', value: 4 },
  { label: 'Strongly Agree', value: 5 },
];

var EQ_QUESTIONS = [
  // ── A. Precision & Improvement (Q1–5) ──
  { text: 'I tend to catch small mistakes that other people miss.', category: 'precision' },
  { text: 'I like to double-check my work before I call it done.', category: 'precision' },
  { text: "I'm always looking for ways to make things run better.", category: 'precision' },
  { text: 'Getting the details right matters a lot to me.', category: 'precision' },
  { text: 'People often come to me when something needs fixing.', category: 'precision' },

  // ── B. Support & Care (Q6–10) ──
  { text: "I can usually tell when someone's going through something, even if they don't say it.", category: 'support' },
  { text: 'I like helping people out without expecting anything back.', category: 'support' },
  { text: 'Making the people around me feel cared for matters a lot to me.', category: 'support' },
  { text: "I often put other people's needs ahead of my own.", category: 'support' },
  { text: 'Helping someone out gives me a real sense of purpose.', category: 'support' },

  // ── C. Achievement & Recognition (Q11–15) ──
  { text: 'I like it when my efforts get noticed and appreciated.', category: 'achievement' },
  { text: 'Hitting my goals is a big part of how I measure success.', category: 'achievement' },
  { text: "I'm pretty driven — success matters to me.", category: 'achievement' },
  { text: "I enjoy getting credit when I've done something well.", category: 'achievement' },
  { text: 'Knowing my peers see me as successful keeps me motivated.', category: 'achievement' },

  // ── D. Creativity & Individuality (Q16–20) ──
  { text: 'My emotions often fuel my creativity.', category: 'creativity' },
  { text: 'I like my work to reflect who I really am.', category: 'creativity' },
  { text: "I feel most like myself when I'm making something new.", category: 'creativity' },
  { text: 'I like chasing new experiences to keep life interesting.', category: 'creativity' },
  { text: 'I get bored with "the way things are" pretty fast and start looking for a better way.', category: 'creativity' },

  // ── E. Optimism & Freedom (Q21–23) ──
  { text: 'I tend to stay optimistic, even when things get hard.', category: 'optimism' },
  { text: 'I do my best work when I have the freedom to choose how I work.', category: 'optimism' },
  { text: "I'd rather keep my options open than lock myself into one plan.", category: 'optimism' },

  // ── F. Assertiveness & Leadership (Q24–28) ──
  { text: "I'm comfortable taking charge and making the call.", category: 'assertiveness' },
  { text: 'I have no problem speaking my mind and standing my ground.', category: 'assertiveness' },
  { text: "I don't shy away from confrontation — I'd rather deal with it head-on.", category: 'assertiveness' },
  { text: "I tend to end up leading, even in groups where I didn't plan to.", category: 'assertiveness' },
  { text: "I'm comfortable holding power and using it to get things done.", category: 'assertiveness' },

  // ── G. Harmony & Peacekeeping (Q29–35) ──
  { text: 'Keeping things peaceful around me matters a lot to me.', category: 'harmony' },
  { text: 'I usually see both sides of an argument and try to help people meet in the middle.', category: 'harmony' },
  { text: "I'd rather things end peacefully than \"win\" an argument.", category: 'harmony' },
  { text: "I'm usually the one trying to smooth things over among my friends or coworkers.", category: 'harmony' },
  { text: "It's hard for me to make a decision if it might cause conflict.", category: 'harmony' },
  { text: 'I sometimes brush off my own needs just to keep the peace.', category: 'harmony' },
  { text: "I'd rather keep the relationship intact than win the argument.", category: 'harmony' },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EQ_CATEGORIES: EQ_CATEGORIES, EQ_OPTIONS: EQ_OPTIONS, EQ_QUESTIONS: EQ_QUESTIONS };
}
