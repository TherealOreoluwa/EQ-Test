/**
 * EQ Test – Question Data
 *
 * Each question belongs to a category and has 5 Likert-scale options.
 * Scores: 1 (low EQ indicator) → 5 (high EQ indicator).
 *
 * Questions marked `reverse: true` are negatively worded — agreement
 * indicates lower EQ — so the engine flips their score (1↔5, 2↔4).
 *
 * Categories:
 *   1. Self-Awareness
 *   2. Self-Regulation
 *   3. Motivation
 *   4. Empathy
 *   5. Social Skills
 *
 * 60 questions total, distributed across the 5 categories.
 */

var EQ_CATEGORIES = [
  {
    id: 'self-awareness',
    name: 'Self-Awareness',
    color: '#6C63FF',
    icon: '🪞',
    description: 'The ability to recognize and understand your own emotions, strengths, weaknesses, and their effect on others.',
  },
  {
    id: 'self-regulation',
    name: 'Self-Regulation',
    color: '#FF6584',
    icon: '🧘',
    description: 'The ability to manage disruptive emotions and impulses and adapt to changing circumstances.',
  },
  {
    id: 'motivation',
    name: 'Motivation',
    color: '#4ADE80',
    icon: '🔥',
    description: 'A passion to work for reasons beyond money or status, with energy and persistence toward goals.',
  },
  {
    id: 'empathy',
    name: 'Empathy',
    color: '#FBBF24',
    icon: '💛',
    description: 'The ability to understand the emotional makeup of other people and treat them according to their reactions.',
  },
  {
    id: 'social-skills',
    name: 'Social Skills',
    color: '#38BDF8',
    icon: '🤝',
    description: 'Proficiency in managing relationships, building networks, and finding common ground.',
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
  // ── Self-Awareness (7 questions) ──
  { text: 'I notice even the smallest inconsistencies and errors in my work.', category: 'self-awareness' },
  { text: 'I can become critical of myself or others when mistakes are made.', category: 'self-awareness', reverse: true },
  { text: 'When given feedback, I focus on the details to understand how to improve.', category: 'self-awareness' },
  { text: 'My creativity is often sparked by my emotional experiences.', category: 'self-awareness' },
  { text: 'I need to express my individuality in my work or artistic endeavors.', category: 'self-awareness' },
  { text: 'I thrive in environments that allow me freedom and the ability to choose.', category: 'self-awareness' },
  { text: 'I am self-reliant and prefer to depend on my own abilities.', category: 'self-awareness' },

  // ── Self-Regulation (11 questions) ──
  { text: 'I frequently check my work to ensure it meets the required standards.', category: 'self-regulation' },
  { text: 'Ensuring that every detail is correct before completing a task is important to me.', category: 'self-regulation' },
  { text: 'I am adaptable and excel in a variety of tasks and roles.', category: 'self-regulation' },
  { text: 'I adapt my approach if it means accomplishing a goal more effectively.', category: 'self-regulation' },
  { text: 'I embrace change and adapt easily to new situations.', category: 'self-regulation' },
  { text: 'Routine tasks are an opportunity for me to find creative ways to engage.', category: 'self-regulation' },
  { text: 'Planning too far ahead feels restrictive to me; I prefer spontaneity.', category: 'self-regulation', reverse: true },
  { text: 'I prefer to keep my options open rather than commit to one course of action.', category: 'self-regulation', reverse: true },
  { text: 'Avoiding tension and conflict is often more comfortable for me than addressing problems.', category: 'self-regulation', reverse: true },
  { text: 'I find it challenging to make decisions when there is a potential for conflict.', category: 'self-regulation', reverse: true },
  { text: 'I sometimes downplay my own needs to keep peace in my relationships.', category: 'self-regulation', reverse: true },

  // ── Motivation (15 questions) ──
  { text: 'Improving and refining systems or processes is a priority for me.', category: 'motivation' },
  { text: 'I often find ways to improve methods that are already considered efficient.', category: 'motivation' },
  { text: 'I feel a strong sense of responsibility to correct inaccuracies for the benefit of others.', category: 'motivation' },
  { text: 'Being appreciated for my contributions is important to me.', category: 'motivation' },
  { text: 'Setting and achieving goals is a fundamental part of how I define success.', category: 'motivation' },
  { text: 'I am driven by my ambition and the desire to be successful.', category: 'motivation' },
  { text: 'I enjoy being recognized for my accomplishments.', category: 'motivation' },
  { text: 'I constantly look for ways to improve my efficiency and productivity.', category: 'motivation' },
  { text: 'Being seen as successful by my peers is an important motivator for me.', category: 'motivation' },
  { text: 'I actively create and pursue new goals once current ones are achieved.', category: 'motivation' },
  { text: 'I feel most alive when I am creating something new and original.', category: 'motivation' },
  { text: 'I often seek out new and exciting experiences to keep life interesting.', category: 'motivation' },
  { text: 'I quickly become bored with the status quo and look for ways to innovate.', category: 'motivation' },
  { text: 'I am optimistic and can usually find the silver lining in difficult situations.', category: 'motivation' },
  { text: 'New ideas and projects excite me more than the implementation or follow-through.', category: 'motivation', reverse: true },

  // ── Empathy (10 questions) ──
  { text: 'I naturally sense when someone needs emotional support.', category: 'empathy' },
  { text: 'I take active steps to help others without expecting anything in return.', category: 'empathy' },
  { text: 'Making sure others feel cared for is a priority in my relationships.', category: 'empathy' },
  { text: 'I often put the needs of others before my own.', category: 'empathy' },
  { text: 'My happiness is closely linked to the well-being of the people I care about.', category: 'empathy' },
  { text: 'I am often approached by people who seek comfort or advice.', category: 'empathy' },
  { text: 'Helping others makes me feel valued and fulfilled.', category: 'empathy' },
  { text: 'Protecting those I care about is just as important as standing up for myself.', category: 'empathy' },
  { text: 'I prefer to listen and understand all viewpoints before expressing my own.', category: 'empathy' },
  { text: 'I believe maintaining a relationship is more important than winning an argument.', category: 'empathy' },

  // ── Social Skills (17 questions) ──
  { text: 'I am often the person who others rely on to find and fix mistakes.', category: 'social-skills' },
  { text: 'I find it easy to build and maintain close, personal relationships.', category: 'social-skills' },
  { text: 'I am comfortable expressing affection and care towards others.', category: 'social-skills' },
  { text: 'I take charge of situations and am confident in making decisions.', category: 'social-skills' },
  { text: 'I am assertive in expressing my opinions and taking a stand.', category: 'social-skills' },
  { text: 'I am not afraid of confrontation and will face conflicts head-on.', category: 'social-skills' },
  { text: 'I naturally take on leadership roles in group settings.', category: 'social-skills' },
  { text: 'Injustice or unfairness prompts me to action; I must speak up.', category: 'social-skills' },
  { text: 'I respect strength in others and am drawn to people who are also assertive.', category: 'social-skills' },
  { text: 'I am comfortable with power and using it to effect change.', category: 'social-skills' },
  { text: 'I strive to maintain harmony in my relationships and environment.', category: 'social-skills' },
  { text: 'I often see multiple sides of an issue and try to mediate disagreements.', category: 'social-skills' },
  { text: 'Peaceful resolutions are more important to me than winning an argument.', category: 'social-skills' },
  { text: 'I am often the peacemaker in my group of friends or at work.', category: 'social-skills' },
  { text: 'I am willing to compromise my own preferences for the sake of group harmony.', category: 'social-skills' },
  { text: 'It\'s important for me that conflicts are resolved amicably and without resentment.', category: 'social-skills' },
  { text: 'I approach disagreements with the goal of finding a solution that satisfies everyone.', category: 'social-skills' },
];

// Export for tests / Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EQ_CATEGORIES, EQ_OPTIONS, EQ_QUESTIONS };
}
