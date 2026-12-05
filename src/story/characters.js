// The playable SpiritWarriors of Volume One.
export const CHARACTERS = [
  {
    id: 'john',
    name: 'John Perez',
    short: 'John',
    initial: 'J',
    color: '#e8b44a',
    role: 'The Beloved',
    tagline: 'Pizza driver, songwriter, coder. Prays in a worn armchair by an east window.',
    gift: 'Worship and the Word; a heart that follows the nudge',
    struggle: 'Thinking it all depends on him',
    home: 'An apartment off 13th Street, just west of the river',
  },
  {
    id: 'marcus',
    name: 'Marcus Reed',
    short: 'Marcus',
    initial: 'M',
    color: '#d9633b',
    role: 'The Street-Wise',
    tagline: 'Slept under the bridge at sixteen. Now he keeps the door at Harbor Light Mission.',
    gift: 'Compassion and discernment; knows the streets and the people on them',
    struggle: 'Never daring to believe the Father is pleased with him',
    home: 'Harbor Light Mission, downtown',
  },
  {
    id: 'caleb',
    name: 'Caleb Thompson',
    short: 'Caleb',
    initial: 'C',
    color: '#7fb069',
    role: 'The Steady',
    tagline: 'Farm kid from past Dodge City. Pours coffee at Daybreak and writes verses on cup sleeves.',
    gift: 'Quiet, rock-solid faith; prayer; loyalty',
    struggle: 'Loneliness, and feeling out of place in the city',
    home: 'A downtown studio with a mattress, a lawn chair and a hot plate',
  },
  {
    id: 'daniel',
    name: 'Daniel Kim',
    short: 'Daniel',
    initial: 'D',
    color: '#5fa8d3',
    role: 'The Thinker',
    tagline: 'Engineer at Meridian Aeronautics. Three years of Hebrew, and notebooks full of questions.',
    gift: 'Wisdom, teaching and deep study',
    struggle: 'Living in his head more than his heart; seasons of doubt',
    home: 'A quiet downtown apartment full of books',
  },
  {
    id: 'ronnie',
    name: 'Ronnie Hale',
    short: 'Ronnie',
    initial: 'R',
    color: '#c45bb8',
    role: 'Big Ronnie',
    tagline: 'Thick neck, red cap, a heavy coat nobody else can see. For now.',
    gift: 'Strength that learns to kneel; a whoop that shakes a church',
    struggle: 'Believing he is only ever "the muscle"',
    home: "His mother's house on the north side",
  },
];

export const byId = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

// Light earned for each tier of sword card.
export const TIER_LIGHT = { 1: 100, 2: 70, 3: 40, 4: 20 };
export const TIER_LABEL = {
  1: 'VICTORY',
  2: 'A strong strike',
  3: 'A glancing blow',
  4: 'The blade held true, but aimed wide',
};
