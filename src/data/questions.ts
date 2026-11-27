import type { Question, Scores } from '../types';

const q = (id: string, text: string, options: [string, string, Partial<Scores>][]): Question => ({
  id,
  text,
  type: 'choice',
  options: options.map(([label, emoji, weights]) => ({ label, emoji, weights })),
});

export const QUESTIONS: Question[] = [
  q('q1', 'Your friend says "I will be there in 5 minutes." What actually happens?', [
    ['They arrive in 5. Who even are you?', '😳', { ghosting: -12, loyalty: 10, caring: 8 }],
    ['45 minutes, plus a whole Story about traffic', '🚗', { ghosting: 14, drama: 8 }],
    ['Replies "on my way" from bed', '🛌', { ghosting: 24, loyalty: -8 }],
    ['Next day. With snacks as an apology', '🍟', { ghosting: 18, caring: 10 }],
  ]),
  q('q2', 'You tell them a secret at 2 AM. By morning...', [
    ['It stays buried. Absolute legend.', '🤐', { leak: -14, loyalty: 12 }],
    ['One close friend "accidentally" knows', '🤫', { leak: 18, snake: 8 }],
    ['The whole group chat knows. Including your aunt', '📢', { leak: 30, snake: 14, drama: 10 }],
    ['They forgot what you told them. Honestly iconic', '🫠', { leak: -6, ghosting: 6 }],
  ]),
  q('q3', 'The bill arrives. Your friend...', [
    ['Already calculated their exact share', '🧮', { moneyReturn: 18, loyalty: 8 }],
    ['Goes to the bathroom. Very suddenly.', '🚻', { moneyReturn: -22, ghosting: 12 }],
    ['Says "I will transfer tomorrow" forever', '💸', { moneyReturn: -28, snake: 10 }],
    ['Pays for everyone and posts about it', '🧾', { moneyReturn: 12, drama: 12, caring: 8 }],
  ]),
  q('q4', 'You are going through it. Your friend...', [
    ['Calls immediately and stays on the phone', '☎️', { caring: 22, loyalty: 12 }],
    ['Sends one "hang in there 🙏" and vanishes', '🙏', { caring: -12, ghosting: 14 }],
    ['Makes it about their own worse day', '🎭', { caring: -18, drama: 20 }],
    ['Shows up with biryani and zero questions', '🍛', { caring: 26, loyalty: 10 }],
  ]),
  q('q5', "Who texts 'we should hang out' the most?", [
    ['Your friend. And they actually book it', '📅', { loyalty: 14, caring: 10 }],
    ['Your friend. The plans die every single time', '💀', { ghosting: 18, drama: 8 }],
    ['Nobody. The chat is a graveyard', '🪦', { ghosting: 22, loyalty: -10 }],
    ['Your friend, but only when they need something', '🤝', { snake: 16, loyalty: -12 }],
  ]),
  q('q6', 'Your friend finds ₹500 on the floor. They...', [
    ['Hand it to you immediately', '💰', { moneyReturn: 16, loyalty: 10 }],
    ['Keep it. Finders keepers, obviously', '😈', { moneyReturn: -20, snake: 14 }],
    ['Split it 50-50 like a business deal', '🤝', { moneyReturn: 6, partnerCrime: 14 }],
    ['Post a reel about their "lucky day"', '📲', { moneyReturn: -8, drama: 16 }],
  ]),
  q('q7', 'A rumor is going around about you. Your friend...', [
    ['Shuts it down in front of everyone', '🛡️', { loyalty: 22, snake: -10, caring: 10 }],
    ['Asks "is it true though?" in front of everyone', '👀', { loyalty: -18, snake: 14, drama: 10 }],
    ['Knows exactly who started it', '🕵️', { snake: 10, leak: 12, partnerCrime: 12 }],
    ['Did not hear it. Was busy living their life', '🎧', { ghosting: 8, loyalty: 4 }],
  ]),
  q('q8', "Group project. Your friend's contribution...", [
    ['Does their part early and checks yours', '✅', { loyalty: 16, caring: 12 }],
    ['Says "I will do the slides" and does nothing', '📑', { ghosting: 20, loyalty: -12 }],
    ['One chaotic 2 AM voice note and somehow it works', '🎙️', { drama: 18, partnerCrime: 16 }],
    ['Takes over everything and becomes the director', '🎬', { drama: 22, loyalty: 6 }],
  ]),
  q('q9', 'You ask for honest feedback on your new look. They say...', [
    ['The truth, gently, with specifics', '🪞', { caring: 18, loyalty: 10 }],
    ['"Fire 🔥" while making a face behind your back', '😬', { snake: 18, drama: 8 }],
    ['Nothing. Just a long blink.', '😶', { ghosting: 10, caring: -12 }],
    ['A 10-minute review with charts', '📊', { drama: 20, caring: 6 }],
  ]),
  q('q10', 'There is a plan at 8 PM. At 7:55 your friend...', [
    ['Is already outside your door', '🚪', { loyalty: 16, ghosting: -14, caring: 10 }],
    ['Asks "is this today?" for the third time', '📆', { ghosting: 20, loyalty: -8 }],
    ['Cancels because their crush posted a story', '💔', { ghosting: 22, drama: 14 }],
    ['Brings three extra people. Surprise!', '🎉', { drama: 18, caring: 6, partnerCrime: 8 }],
  ]),
  q('q11', "Their phone has a folder named 'evidence'. What's in it?", [
    ['Screenshots of your inside jokes', '🧩', { caring: 18, loyalty: 10 }],
    ['Your most embarrassing moments, organized', '🗂️', { leak: 24, snake: 14, drama: 12 }],
    ['Receipts of every ₹50 they owe you', '🧾', { moneyReturn: -18, snake: 8 }],
    ['Nothing. They just like the aesthetic', '📁', { ghosting: 4, drama: 6 }],
  ]),
  q('q12', "You're in trouble. Your friend's first move...", [
    ['Makes a plan with you', '🧠', { loyalty: 18, partnerCrime: 12, caring: 10 }],
    ['Posts a cryptic story about it', '📱', { drama: 22, leak: 12 }],
    ['Disappears "to protect themselves"', '🫥', { ghosting: 24, loyalty: -14 }],
    ['Laughs, then fixes it', '😂', { snake: 8, loyalty: 12, partnerCrime: 14 }],
  ]),
  q('q13', 'They borrow your charger. Two weeks later...', [
    ['Returned it, with a thank-you note', '🔌', { moneyReturn: 16, caring: 10 }],
    ["It's in their bag. They just never mention it", '🎒', { moneyReturn: -18, snake: 12 }],
    ['They borrowed it again. From you. Again.', '🔁', { moneyReturn: -24, drama: 10 }],
    ['Gave it to someone else, no context', '➡️', { moneyReturn: -22, leak: 8, snake: 10 }],
  ]),
  q('q14', 'Secret mission: get the last slice of cake. Your friend...', [
    ['Distracts everyone while you take it', '🍰', { partnerCrime: 24, loyalty: 12 }],
    ['Eats it themselves and blames the dog', '🐶', { snake: 18, drama: 14 }],
    ['Splits it fairly. Boring but respected', '🍽️', { caring: 12, loyalty: 8 }],
    ['Announces it to the whole room first', '📣', { drama: 20, leak: 10 }],
  ]),
  q('q15', 'How do they react when you cancel on them?', [
    ['"No worries, rest up!" and mean it', '🌿', { caring: 20, loyalty: 12 }],
    ['Sends 14 voice notes about it', '🎤', { drama: 24, ghosting: 6 }],
    ['Ghost-replies with "k" and leaves you on read', '👻', { ghosting: 20, loyalty: -8 }],
    ['Comes to your house anyway', '🏠', { caring: 18, partnerCrime: 12 }],
  ]),
  q('q16', 'Trust test: you leave your phone unlocked. They...', [
    ["Don't even look. Respect.", '📴', { loyalty: 20, leak: -10, snake: -8 }],
    ['Glance once. Immediately look away', '👀', { leak: 8, snake: 6 }],
    ['Read your entire chat history', '📖', { leak: 28, snake: 16 }],
    ["Add their own contact as 'Emergency'", '📇', { caring: 14, partnerCrime: 16 }],
  ]),
  q('q17', "Your friend's idea of 'being there' is...", [
    ['A 3 AM phone call that lasts an hour', '🌙', { caring: 22, loyalty: 12 }],
    ['A single emoji reaction to your 6 paragraphs', '👍', { caring: -14, ghosting: 12 }],
    ['A dramatic monologue about how hard life is', '🎭', { drama: 24, caring: -8 }],
    ['Silently fixing the problem before you notice', '🛠️', { caring: 26, loyalty: 10 }],
  ]),
  q('q18', 'Money question: they need ₹2,000. They ask...', [
    ['Once, clearly, and pay back on time', '🤝', { moneyReturn: 18, loyalty: 10 }],
    ['With a 40-minute sob story first', '😭', { moneyReturn: -14, drama: 18 }],
    ['Three times in one day, different stories', '🎲', { moneyReturn: -28, snake: 18 }],
    ['Never ask. Just disappear for a week', '👻', { moneyReturn: -10, ghosting: 20 }],
  ]),
  q('q19', "You're new somewhere. Your friend introduces you as...", [
    ['"My favorite person. Be nice."', '🛡️', { loyalty: 22, caring: 16 }],
    ['"This is my chaotic friend 😂"', '🎪', { drama: 14, loyalty: 6 }],
    ["Doesn't introduce you at all", '🫥', { ghosting: 18, loyalty: -10 }],
    ['"My partner in crime" and winks', '🤝', { partnerCrime: 22, loyalty: 10 }],
  ]),
  q('q20', "They say 'I trust you with my life.' Do you believe them?", [
    ['Yes. Fully. We have been through wars', '⚔️', { loyalty: 24, partnerCrime: 16 }],
    ['Depends how much money is involved', '💵', { moneyReturn: -10, snake: 12 }],
    ['They say that to everyone', '🎤', { snake: 14, drama: 14, loyalty: -8 }],
    ['They said it while asking for a favor', '🙏', { snake: 16, loyalty: -6 }],
  ]),
  q('q21', 'Friend group drama breaks out. Your friend...', [
    ['Stays out of it and checks on you', '🧊', { loyalty: 14, caring: 14, drama: -12 }],
    ['Starts a separate group chat immediately', '💬', { drama: 24, leak: 16, snake: 10 }],
    ['Picks sides before anyone else does', '⚔️', { drama: 20, partnerCrime: 12 }],
    ['Tells everyone they are "just joking"', '🤡', { drama: 22, snake: 12 }],
  ]),
  q('q22', 'Your friend promises to keep a surprise secret. They...', [
    ["Couldn't even hint. Zero leaks.", '🤐', { leak: -16, loyalty: 12 }],
    ['Told one person who told everyone', '📢', { leak: 26, snake: 10 }],
    ["Changed the plan last minute 'for fun'", '🎲', { drama: 18, partnerCrime: 10 }],
    ['Forgot the surprise entirely', '🫠', { ghosting: 14, caring: -8 }],
  ]),
  q('q23', 'Late-night "are you up?" text. Really it is about...', [
    ['A genuine crisis. They needed you', '🌙', { caring: 20, loyalty: 12 }],
    ['A meme they found 4 hours ago', '🧃', { ghosting: 12, drama: 8 }],
    ['Gossip they had to tell someone', '🤫', { leak: 22, snake: 8 }],
    ['A plan to do something mildly illegal', '🕵️', { partnerCrime: 24, loyalty: 8 }],
  ]),
  q('q24', 'If you disappeared for a week, your friend would...', [
    ['Call everyone. File a report. Bring snacks.', '🚨', { caring: 24, loyalty: 20 }],
    ['Notice after three weeks, maybe', '🗓️', { ghosting: 24, loyalty: -12 }],
    ['Assume you are alive and posting stories', '📲', { ghosting: 14, snake: 6 }],
    ['Track you down using very questionable methods', '🗺️', { partnerCrime: 22, snake: 10, caring: 8 }],
  ]),
];

export function pickQuestions(n = 10): Question[] {
  return [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, n);
}
