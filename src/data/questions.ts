import type { Localized, Question, Scores } from '../types';

const L = (en: string, ta: string, tanglish: string): Localized => ({ en, ta, tanglish });

const q = (
  id: string,
  text: Localized,
  options: [Localized, string, Partial<Scores>][],
): Question => ({
  id,
  text,
  type: 'choice',
  options: options.map(([label, emoji, weights]) => ({ label, emoji, weights })),
});

export const QUESTIONS: Question[] = [
  q('q1', L(
    'Your friend says "I will be there in 5 minutes." What actually happens?',
    'உங்கள் நண்பர் "5 நிமிடத்தில் வருகிறேன்" என்று சொல்கிறார். உண்மையில் என்ன நடக்கிறது?',
    'Un friend "5 nimishathula varuren" nu solraan. Real-aa enna nadakkuthu?',
  ), [
    [L('They arrive in 5. Who even are you?', '5 நிமிடத்திலேயே வருகிறார். நீங்கள் யாரேனும்?', '5 nimishathulaye varraanga. Neenga yaarunga?'), '😳', { ghosting: -12, loyalty: 10, caring: 8 }],
    [L('45 minutes, plus a whole Story about traffic', '45 நிமிடம், கூடவே ட்ராஃபிக் பற்றி ஒரு ஸ்டோரி', '45 nimisham, kooda traffic pathi oru full story'), '🚗', { ghosting: 14, drama: 8 }],
    [L('Replies "on my way" from bed', 'படுக்கையிலிருந்து "வழியில் இருக்கிறேன்" என்று பதில்', 'Bed-la irunthu "on my way" nu reply'), '🛌', { ghosting: 24, loyalty: -8 }],
    [L('Next day. With snacks as an apology', 'அடுத்த நாள். மன்னிப்புக்காக ஸ்நாக்ஸ் கொண்டு', 'Next day. Apology-ku snacks kooda'), '🍟', { ghosting: 18, caring: 10 }],
  ]),
  q('q2', L(
    'You tell them a secret at 2 AM. By morning...',
    'நீங்கள் அவர்களிடம் 2 AM-க்கு ஒரு ரகசியம் சொல்கிறீர்கள். காலையில்...',
    'Neenga avangalukku 2 AM-ku oru secret sollitu. Morning-a...',
  ), [
    [L('It stays buried. Absolute legend.', 'அது புதைந்தே இருக்கும். முழு லெஜண்ட்.', 'Adhu bury aayirukkum. Full legend.'), '🤐', { leak: -14, loyalty: 12 }],
    [L('One close friend "accidentally" knows', 'ஒரு நெருங்கிய நண்பர் "தவறவிட்டு" தெரிந்துகொள்கிறார்', 'Oru close friend "accidentally" therinjidulaar'), '🤫', { leak: 18, snake: 8 }],
    [L('The whole group chat knows. Including your aunt', 'முழு குழு அரட்டையும் தெரிந்துகொள்கிறது. உங்கள் அத்தையும் கூட', 'Full group chat-ku theriyum. Unga aunt-um included'), '📢', { leak: 30, snake: 14, drama: 10 }],
    [L('They forgot what you told them. Honestly iconic', 'நீங்கள் சொன்னதை அவர்கள் மறந்துவிட்டார்கள். உண்மையில் ஐகானிக்', 'Neenga solladhu avangalukku marandhiduvaanga. Honestly iconic'), '🫠', { leak: -6, ghosting: 6 }],
  ]),
  q('q3', L(
    'The bill arrives. Your friend...',
    'பில் வருகிறது. உங்கள் நண்பர்...',
    'Bill varuthu. Un friend...',
  ), [
    [L('Already calculated their exact share', 'ஏற்கனவே தங்கள் சரியான பங்கைக் கணக்கிட்டுவிட்டார்கள்', 'Already sariyaana share-a calculate pannidulaar'), '🧮', { moneyReturn: 18, loyalty: 8 }],
    [L('Goes to the bathroom. Very suddenly.', 'கழிவறைக்கு செல்கிறார்கள். மிகவும் திடீரென.', 'Bathroom-ku poyidulaar. Romba sudden-aa.'), '🚻', { moneyReturn: -22, ghosting: 12 }],
    [L('Says "I will transfer tomorrow" forever', '"நாளை ட்ரான்ஸ்ஃபர் செய்கிறேன்" என்று எப்போதும் சொல்கிறார்கள்', '"Naalaikku transfer pannuren" nu neechi sollumaa solluvaanga'), '💸', { moneyReturn: -28, snake: 10 }],
    [L('Pays for everyone and posts about it', 'எல்லோருக்கும் பணம் செலுத்தி அதைப் பற்றி போஸ்ட் போடுகிறார்கள்', 'Ellorukum pay pannitu adha pathi post podraanga'), '🧾', { moneyReturn: 12, drama: 12, caring: 8 }],
  ]),
  q('q4', L(
    'You are going through it. Your friend...',
    'நீங்கள் கஷ்டத்தில் இருக்கிறீர்கள். உங்கள் நண்பர்...',
    'Neenga struggle pannura. Un friend...',
  ), [
    [L('Calls immediately and stays on the phone', 'உடனே அழைத்து ஃபோனில் இருக்கிறார்கள்', 'Udane call pannitu phone-la irukkaanga'), '☎️', { caring: 22, loyalty: 12 }],
    [L('Sends one "hang in there 🙏" and vanishes', 'ஒரு "ஹேங் இன் தியர் 🙏" அனுப்பி மறைந்துவிடுகிறார்கள்', 'Oru "hang in there 🙏" anuppitu mizhugiraanga'), '🙏', { caring: -12, ghosting: 14 }],
    [L('Makes it about their own worse day', 'தங்கள் சொந்த மோசமான நாளைப் பற்றி மாற்றுகிறார்கள்', 'Avanga sonda worst day-a pathi maathidulaar'), '🎭', { caring: -18, drama: 20 }],
    [L('Shows up with biryani and zero questions', 'பிரியாணி கொண்டு வருகிறார்கள், கேள்விகள் எதுவும் இல்லை', 'Biryani kooda varraanga, zero questions'), '🍛', { caring: 26, loyalty: 10 }],
  ]),
  q('q5', L(
    "Who texts 'we should hang out' the most?",
    "'நாம் சந்தித்து பேசலாம்' என்று யார் அதிகம் மெசேஜ் செய்கிறார்கள்?",
    "'Naanga meet pannalaam' nu yaaru adhigam message pannraanga?",
  ), [
    [L('Your friend. And they actually book it', 'உங்கள் நண்பர். மேலும் உண்மையாகவே திட்டமிடுகிறார்கள்', 'Un friend. Kooda real-aa book pannraanga'), '📅', { loyalty: 14, caring: 10 }],
    [L('Your friend. The plans die every single time', 'உங்கள் நண்பர். திட்டங்கள் ஒவ்வொரு முறையும் செத்துவிடுகிறது', 'Un friend. Plans ellam every time suthi sethidum'), '💀', { ghosting: 18, drama: 8 }],
    [L('Nobody. The chat is a graveyard', 'யாரும் இல்லை. அரட்டை ஒரு கல்லறை', 'Yaaru illa. Chat oru graveyard'), '🪦', { ghosting: 22, loyalty: -10 }],
    [L('Your friend, but only when they need something', 'உங்கள் நண்பர், ஆனால் ஏதோ தேவைப்படும்போது மட்டும்', 'Un friend, aana edhuvum venum-nu irukum bodhu mattum'), '🤝', { snake: 16, loyalty: -12 }],
  ]),
  q('q6', L(
    'Your friend finds ₹500 on the floor. They...',
    'உங்கள் நண்பர் தரையில் ₹500 கண்டுபிடிக்கிறார்கள். அவர்கள்...',
    'Un friend floor-la ₹500 kandupidikkaanga. Avanga...',
  ), [
    [L('Hand it to you immediately', 'உடனே உங்களிடம் கொடுக்கிறார்கள்', 'Udane unna kudukkaanga'), '💰', { moneyReturn: 16, loyalty: 10 }],
    [L('Keep it. Finders keepers, obviously', 'வைத்துக்கொள்கிறார்கள். கண்டவர் வைத்துக்கொள்வார், தெரியும்', 'Veitukolluvaanga. Finders keepers, obviously'), '😈', { moneyReturn: -20, snake: 14 }],
    [L('Split it 50-50 like a business deal', 'வணிக ஒப்பந்தம் போல 50-50 பிரிக்கிறார்கள்', 'Business deal maari 50-50 pirikkraanga'), '🤝', { moneyReturn: 6, partnerCrime: 14 }],
    [L('Post a reel about their "lucky day"', 'தங்கள் "அதிர்ஷட நாள்" பற்றி ஒரு ரீல் போடுகிறார்கள்', 'Avanga "lucky day" pathi oru reel podraanga'), '📲', { moneyReturn: -8, drama: 16 }],
  ]),
  q('q7', L(
    'A rumor is going around about you. Your friend...',
    'உங்களைப் பற்றி ஒரு வதந்தி பரவுகிறது. உங்கள் நண்பர்...',
    'Unna pathi oru rumor varuthu. Un friend...',
  ), [
    [L('Shuts it down in front of everyone', 'எல்லோர் முன்னும் அதை நிறுத்துகிறார்கள்', 'Ellaa munnadi adha shut pannuvaanga'), '🛡️', { loyalty: 22, snake: -10, caring: 10 }],
    [L('Asks "is it true though?" in front of everyone', 'எல்லோர் முன்னும் "உண்மையா?" என்று கேட்கிறார்கள்', 'Ellaa munnadi "aana adhu true-a?" nu kekkuraanga'), '👀', { loyalty: -18, snake: 14, drama: 10 }],
    [L('Knows exactly who started it', 'யார் தொடங்கினார்கள் என்பதை சரியாக தெரிந்தவர்', 'Yaaru start pannradhu nu sariya theriyum'), '🕵️', { snake: 10, leak: 12, partnerCrime: 12 }],
    [L('Did not hear it. Was busy living their life', 'கேட்கவில்லை. தங்கள் வாழ்க்கையில் பிஸியாக இருந்தார்கள்', 'Kekka le. Avanga sonda life-la busy-aa irundhaanga'), '🎧', { ghosting: 8, loyalty: 4 }],
  ]),
  q('q8', L(
    "Group project. Your friend's contribution...",
    'குழு திட்டம். உங்கள் நண்பரின் பங்களிப்பு...',
    'Group project. Un friend-oda contribution...',
  ), [
    [L('Does their part early and checks yours', 'தங்கள் பகுதியை சீக்கிரம் செய்து உங்களதை சரிபார்க்கிறார்கள்', 'Avanga part-a munnadi pannitu unga part-a check pannuvaanga'), '✅', { loyalty: 16, caring: 12 }],
    [L('Says "I will do the slides" and does nothing', '"ஸ்லைட்ஸ் நான் செய்கிறேன்" என்று சொல்லி எதுவும் செய்யவில்லை', '"Slides naan pannuren" nu solli onnum pannala'), '📑', { ghosting: 20, loyalty: -12 }],
    [L('One chaotic 2 AM voice note and somehow it works', 'ஒரு குழப்பமான 2 AM வாய்ஸ் நோட், எப்படியோ அது வேலை செய்கிறது', 'Oru chaotic 2 AM voice note, apdiye work aagum'), '🎙️', { drama: 18, partnerCrime: 16 }],
    [L('Takes over everything and becomes the director', 'எல்லாவற்றையும் கைப்பற்றி இயக்குநராகிறார்கள்', 'Ellathaiyum takeover pannitu director aagidulaar'), '🎬', { drama: 22, loyalty: 6 }],
  ]),
  q('q9', L(
    'You ask for honest feedback on your new look. They say...',
    'உங்கள் புதிய தோற்றத்திற்கு நேர்மையான கருத்து கேட்கிறீர்கள். அவர்கள் சொல்கிறார்கள்...',
    'Un pudhu look-ku honest feedback kekkira. Avanga solraanga...',
  ), [
    [L('The truth, gently, with specifics', 'உண்மையை, மெதுவாக, விவரங்களுடன்', 'Truth-a, gently, specifics kooda'), '🪞', { caring: 18, loyalty: 10 }],
    [L('"Fire 🔥" while making a face behind your back', '"ஃபயர் 🔥" என்று சொல்லி உங்கள் பின்னால் முகம் சுழிக்கிறார்கள்', '"Fire 🔥" nu solli un pinnala face vikattu'), '😬', { snake: 18, drama: 8 }],
    [L('Nothing. Just a long blink.', 'எதுவும் இல்லை. ஒரு நீண்ட கண் சிமிட்டு.', 'Onnum illa. Oru long blink.'), '😶', { ghosting: 10, caring: -12 }],
    [L('A 10-minute review with charts', 'வரைபடங்களுடன் 10 நிமிட ஆய்வு', 'Charts kooda 10 nimish review'), '📊', { drama: 20, caring: 6 }],
  ]),
  q('q10', L(
    'There is a plan at 8 PM. At 7:55 your friend...',
    '8 PM-க்கு ஒரு திட்டம். 7:55-க்கு உங்கள் நண்பர்...',
    '8 PM-ku oru plan. 7:55-ku un friend...',
  ), [
    [L('Is already outside your door', 'ஏற்கனவே உங்கள் கதவு வெளியே இருக்கிறார்கள்', 'Already unga door outer-la irukkaanga'), '🚪', { loyalty: 16, ghosting: -14, caring: 10 }],
    [L('Asks "is this today?" for the third time', 'மூன்றாவது முறையாக "இது இன்றோ?" என்று கேட்கிறார்கள்', 'Moonavathu thadava "idhu ippo-a?" nu kekkuraanga'), '📆', { ghosting: 20, loyalty: -8 }],
    [L('Cancels because their crush posted a story', 'தங்கள் காதல் ஒரு ஸ்டோரி போட்டதால் கேன்சல் செய்கிறார்கள்', 'Avanga crush oru story podraal, adhaan cancel pannu'), '💔', { ghosting: 22, drama: 14 }],
    [L('Brings three extra people. Surprise!', 'மூன்று கூடுதல் பேரை அழைத்து வருகிறார்கள். ஸர்ப்ரைஸ்!', 'Moonu extra peru kooda varraanga. Surprise!'), '🎉', { drama: 18, caring: 6, partnerCrime: 8 }],
  ]),
  q('q11', L(
    "Their phone has a folder named 'evidence'. What's in it?",
    "அவர்களின் ஃபோனில் 'evidence' என்ற பெயரில் ஒரு ஃபோல்டர் உள்ளது. அதில் என்ன இருக்கிறது?",
    "Avanga phone-la 'evidence' nu oru folder iruku. Adhula enna iruku?",
  ), [
    [L('Screenshots of your inside jokes', 'உங்கள் உள்ளார்ந்த ஜோக்ஸ் ஸ்க்ரீன்ஷாட்ஸ்', 'Un inside jokes-oda screenshots'), '🧩', { caring: 18, loyalty: 10 }],
    [L('Your most embarrassing moments, organized', 'உங்கள் மிகவும் வெட்கமான தருணங்கள், ஒழுங்காக', 'Un most embarrassing moments, organize pannitu'), '🗂️', { leak: 24, snake: 14, drama: 12 }],
    [L('Receipts of every ₹50 they owe you', 'அவர்கள் உங்களுக்கு தர வேண்டிய ஒவ்வொரு ₹50-ன் ரசீதுகள்', 'Avanga unna tharva odhu ₹50-oda receipts'), '🧾', { moneyReturn: -18, snake: 8 }],
    [L('Nothing. They just like the aesthetic', 'எதுவும் இல்லை. அவர்களுக்கு அந்த அழகு பிடிக்கும்', 'Onnum illa. Avangalukku adhu aesthetic-a pidikkum'), '📁', { ghosting: 4, drama: 6 }],
  ]),
  q('q12', L(
    "You're in trouble. Your friend's first move...",
    'நீங்கள் சிக்கலில் இருக்கிறீர்கள். உங்கள் நண்பரின் முதல் நடவடிக்கை...',
    'Neenga trouble-la irukka. Un friend-oda first move...',
  ), [
    [L('Makes a plan with you', 'உங்களுடன் ஒரு திட்டம் போடுகிறார்கள்', 'Unna kooda oru plan podraanga'), '🧠', { loyalty: 18, partnerCrime: 12, caring: 10 }],
    [L('Posts a cryptic story about it', 'அதைப் பற்றி ஒரு புதிரான ஸ்டோரி போடுகிறார்கள்', 'Adha pathi oru cryptic story podraanga'), '📱', { drama: 22, leak: 12 }],
    [L('Disappears "to protect themselves"', '"தங்களை காப்பாற்ற" மறைந்துவிடுகிறார்கள்', '"Sonda thanna protect panna" mizhugiraanga'), '🫥', { ghosting: 24, loyalty: -14 }],
    [L('Laughs, then fixes it', 'சிரித்து, பிறகு சரி செய்கிறார்கள்', 'Laugh pannitu, apparam fix pannu'), '😂', { snake: 8, loyalty: 12, partnerCrime: 14 }],
  ]),
  q('q13', L(
    'They borrow your charger. Two weeks later...',
    'அவர்கள் உங்கள் சார்ஜரை கடன் வாங்குகிறார்கள். இரண்டு வாரங்களுக்கு பிறகு...',
    'Avanga unga charger-a kadan vaangikitaanga. Rendu vaaram apparam...',
  ), [
    [L('Returned it, with a thank-you note', 'நன்றி குறிப்புடன் திருப்பி தந்தார்கள்', 'Thanks note kooda thiruppi tharudaanga'), '🔌', { moneyReturn: 16, caring: 10 }],
    [L("It's in their bag. They just never mention it", 'அது அவர்களின் பேக்கில் உள்ளது. அவர்கள் அதைப் பற்றி சொல்லவே இல்லை', 'Adhu avanga bag-la iruku. Aana avanga sollave sollala'), '🎒', { moneyReturn: -18, snake: 12 }],
    [L('They borrowed it again. From you. Again.', 'மீண்டும் கடன் வாங்கினார்கள். உங்களிடமிருந்து. மீண்டும்.', 'Innum vaangikitaanga. Un kitta. Innum.'), '🔁', { moneyReturn: -24, drama: 10 }],
    [L('Gave it to someone else, no context', 'வேறு யாருக்கோ கொடுத்துவிட்டார்கள், காரணம் எதுவும் இல்லை', 'Vera yarukavathu kuduthu, context edhuvum illa'), '➡️', { moneyReturn: -22, leak: 8, snake: 10 }],
  ]),
  q('q14', L(
    'Secret mission: get the last slice of cake. Your friend...',
    'ரகசிய பணி: கடைசி கேக் துண்டை எடுப்பது. உங்கள் நண்பர்...',
    'Secret mission: last cake slice edukkudhu. Un friend...',
  ), [
    [L('Distracts everyone while you take it', 'நீங்கள் எடுக்கும் போது எல்லோரையும் கவனம் திருப்புகிறார்கள்', 'Neenga edukkum bodhu elloraiyum distract pannu'), '🍰', { partnerCrime: 24, loyalty: 12 }],
    [L('Eats it themselves and blames the dog', 'தாங்களே சாப்பிட்டு நாயை குறை சொல்கிறார்கள்', 'Avange sapittaa dog-a blame pannu'), '🐶', { snake: 18, drama: 14 }],
    [L('Splits it fairly. Boring but respected', 'நியாயமாக பிரிக்கிறார்கள். சலிப்பானது, ஆனால் மரியாதை', 'Fair-aa pirikkraanga. Boring, aana respect'), '🍽️', { caring: 12, loyalty: 8 }],
    [L('Announces it to the whole room first', 'முதலில் முழு அறைக்கும் அறிவிக்கிறார்கள்', 'Munnadi full room-ku announce pannu'), '📣', { drama: 20, leak: 10 }],
  ]),
  q('q15', L(
    'How do they react when you cancel on them?',
    'நீங்கள் அவர்களிடம் கேன்சல் செய்யும்போது அவர்கள் எப்படி ரீஆக்ட் செய்கிறார்கள்?',
    'Neenga avangalukku cancel pannumbodhu avanga eppadi react pannraanga?',
  ), [
    [L('"No worries, rest up!" and mean it', '"பரவாயில்லை, ஓய்வெடுங்கள்!" என்று உண்மையாகவே சொல்கிறார்கள்', '"No worries, rest up!" nu real-aa sollraanga'), '🌿', { caring: 20, loyalty: 12 }],
    [L('Sends 14 voice notes about it', 'அதைப் பற்றி 14 வாய்ஸ் நோட்ஸ் அனுப்புகிறார்கள்', 'Adha pathi 14 voice notes anuppraanga'), '🎤', { drama: 24, ghosting: 6 }],
    [L('Ghost-replies with "k" and leaves you on read', '"k" என்று கோஸ்ட் பதில் அளித்து உங்களை ரீட் செய்யாமல் விடுகிறார்கள்', '"k" nu ghost reply pannitu unna read-la vittu'), '👻', { ghosting: 20, loyalty: -8 }],
    [L('Comes to your house anyway', 'எப்படியும் உங்கள் வீட்டிற்கு வருகிறார்கள்', 'Apdiye unga veetukku varraanga'), '🏠', { caring: 18, partnerCrime: 12 }],
  ]),
  q('q16', L(
    'Trust test: you leave your phone unlocked. They...',
    'நம்பிக்கை சோதனை: நீங்கள் உங்கள் ஃபோனை லாக் செய்யாமல் விடுகிறீர்கள். அவர்கள்...',
    'Trust test: neenga phone-a unlock-la vittu. Avanga...',
  ), [
    [L("Don't even look. Respect.", 'பார்க்கவே இல்லை. மரியாதை.', 'Paarkave le. Respect.'), '📴', { loyalty: 20, leak: -10, snake: -8 }],
    [L('Glance once. Immediately look away', 'ஒரு முறை பார்த்து உடனே திரும்பி பார்க்கிறார்கள்', 'Oru thadava paaru. Udane therumbu paaru'), '👀', { leak: 8, snake: 6 }],
    [L('Read your entire chat history', 'உங்கள் முழு அரட்டை வரலாறையும் படிக்கிறார்கள்', 'Un full chat history-a padikkiraanga'), '📖', { leak: 28, snake: 16 }],
    [L("Add their own contact as 'Emergency'", "தங்கள் சொந்த கான்டாக்டை 'Emergency' ஆக சேர்க்கிறார்கள்", "Sonda contact-a 'Emergency' nu add pannu"), '📇', { caring: 14, partnerCrime: 16 }],
  ]),
  q('q17', L(
    "Your friend's idea of 'being there' is...",
    "உங்கள் நண்பரின் 'உங்களுக்கு ஆதரவாக இருப்பது' என்பதன் பொருள்...",
    "Un friend-oda 'being there' nu solradhu...",
  ), [
    [L('A 3 AM phone call that lasts an hour', 'ஒரு மணி நேரம் நீடிக்கும் 3 AM ஃபோன் கால்', 'Oru mani neram irukum 3 AM phone call'), '🌙', { caring: 22, loyalty: 12 }],
    [L('A single emoji reaction to your 6 paragraphs', 'உங்கள் 6 பத்திகளுக்கு ஒரு எமோஜி ரீஆக்ஷன்', 'Un 6 paragraph-ku oru emoji reaction'), '👍', { caring: -14, ghosting: 12 }],
    [L('A dramatic monologue about how hard life is', 'வாழ்க்கை எவ்வளவு கஷ்டம் என்று ஒரு டிராமாவான மோனாலாக்', 'Life eppadi kashttam nu oru dramatic monologue'), '🎭', { drama: 24, caring: -8 }],
    [L('Silently fixing the problem before you notice', 'நீங்கள் கவனிக்கும் முன்பே அமைதியாக பிரச்சனையை சரி செய்கிறார்கள்', 'Neenga paarkkum munnadiye silent-aa problem-a fix pannu'), '🛠️', { caring: 26, loyalty: 10 }],
  ]),
  q('q18', L(
    'Money question: they need ₹2,000. They ask...',
    'பண கேள்வி: அவர்களுக்கு ₹2,000 தேவை. அவர்கள் கேட்கிறார்கள்...',
    'Money question: avangalukku ₹2,000 venum. Avanga kekkuraanga...',
  ), [
    [L('Once, clearly, and pay back on time', 'ஒரு முறை, தெளிவாக, சரியான நேரத்தில் திருப்பி செலுத்துகிறார்கள்', 'Oru thadava, clear-aa, time-ku tharppidulaar'), '🤝', { moneyReturn: 18, loyalty: 10 }],
    [L('With a 40-minute sob story first', 'முதலில் 40 நிமிட அழுகை கதை', 'Munnadi 40 nimish sob story'), '😭', { moneyReturn: -14, drama: 18 }],
    [L('Three times in one day, different stories', 'ஒரே நாளில் மூன்று முறை, வெவ்வேறு கதைகள்', 'Oru naal-la moonu thadava, vera vera stories'), '🎲', { moneyReturn: -28, snake: 18 }],
    [L('Never ask. Just disappear for a week', 'கேட்கவே இல்லை. ஒரு வாரம் மறைந்துவிடுகிறார்கள்', 'Kekkave le. Oru vaaram mizhugiraanga'), '👻', { moneyReturn: -10, ghosting: 20 }],
  ]),
  q('q19', L(
    "You're new somewhere. Your friend introduces you as...",
    'நீங்கள் புதிய இடத்தில் இருக்கிறீர்கள். உங்கள் நண்பர் உங்களை அறிமுகம் செய்கிறார்கள்...',
    'Neenga pudhu edathula irukka. Un friend unna introduce pannraanga...',
  ), [
    [L('"My favorite person. Be nice."', '"என் பிடித்த நபர். நல்லதாக நடந்துகொள்ளுங்கள்."', '"En favourite person. Nice-aa irunga."'), '🛡️', { loyalty: 22, caring: 16 }],
    [L('"This is my chaotic friend 😂"', '"இது என் குழப்பமான நண்பர் 😂"', '"Idhu en chaotic friend 😂"'), '🎪', { drama: 14, loyalty: 6 }],
    [L("Doesn't introduce you at all", 'உங்களை அறிமுகமே செய்யவில்லை', 'Unna introduce ma panave le'), '🫥', { ghosting: 18, loyalty: -10 }],
    [L('"My partner in crime" and winks', '"என் கூட்டணி குற்றவாளி" என்று கண்ணை சிமிட்டுகிறார்கள்', '"En partner in crime" nu wink pannu'), '🤝', { partnerCrime: 22, loyalty: 10 }],
  ]),
  q('q20', L(
    "They say 'I trust you with my life.' Do you believe them?",
    "'உங்களிடம் என் உயிரை நம்புகிறேன்' என்று சொல்கிறார்கள். நீங்கள் நம்புகிறீர்களா?",
    "'Unna en uyir naan namburen' nu solraanga. Neenga namburiya?",
  ), [
    [L('Yes. Fully. We have been through wars', 'ஆம். முழுவதும். நாங்கள் போர்களை கடந்து வந்திருக்கிறோம்', 'Aama. Fully. Naanga wars ellam kaadchi vachirukom'), '⚔️', { loyalty: 24, partnerCrime: 16 }],
    [L('Depends how much money is involved', 'எவ்வளவு பணம் சம்பந்தப்பட்டிருக்கிறது என்பதை பொறுத்தது', 'Edhuvum money-a depend pannuthu'), '💵', { moneyReturn: -10, snake: 12 }],
    [L('They say that to everyone', 'அவர்கள் அதை எல்லோரிடமும் சொல்கிறார்கள்', 'Avanga adha ellorukum sollvaanga'), '🎤', { snake: 14, drama: 14, loyalty: -8 }],
    [L('They said it while asking for a favor', 'ஒரு உதவி கேட்கும்போது அதை சொன்னார்கள்', 'Oru favour kekkumbodhu adha sollidulaar'), '🙏', { snake: 16, loyalty: -6 }],
  ]),
  q('q21', L(
    'Friend group drama breaks out. Your friend...',
    'நண்பர் குழுவில் டிராமா வெடிக்கிறது. உங்கள் நண்பர்...',
    'Friend group drama break aaguthu. Un friend...',
  ), [
    [L('Stays out of it and checks on you', 'அதில் ஈடுபடாமல் உங்களை கவனிக்கிறார்கள்', 'Adhula serndhu illa, unna check pannu'), '🧊', { loyalty: 14, caring: 14, drama: -12 }],
    [L('Starts a separate group chat immediately', 'உடனே ஒரு தனி குழு அரட்டை தொடங்குகிறார்கள்', 'Udane vera group chat start pannu'), '💬', { drama: 24, leak: 16, snake: 10 }],
    [L('Picks sides before anyone else does', 'யாரும் எடுக்கும் முன்பே பக்கம் எடுக்கிறார்கள்', 'Yaaru edukkum munnadiye side eduttu'), '⚔️', { drama: 20, partnerCrime: 12 }],
    [L('Tells everyone they are "just joking"', '"நான் வெறும் ஜோக் செய்கிறேன்" என்று எல்லோரிடமும் சொல்கிறார்கள்', '"Naan just joking" nu ellorukum sollvaanga'), '🤡', { drama: 22, snake: 12 }],
  ]),
  q('q22', L(
    'Your friend promises to keep a surprise secret. They...',
    'உங்கள் நண்பர் ஒரு ஸர்ப்ரைஸ் ரகசியத்தை காப்பாற்ற உறுதி அளிக்கிறார்கள். அவர்கள்...',
    'Un friend oru surprise secret-a keep panna promise pannu. Avanga...',
  ), [
    [L("Couldn't even hint. Zero leaks.", 'குறிப்பு கூட சொல்ல முடியவில்லை. பூஜ்ஜிய கசிவு.', 'Hint edhuvum sollave mudiyala. Zero leaks.'), '🤐', { leak: -16, loyalty: 12 }],
    [L('Told one person who told everyone', 'ஒருவரிடம் சொன்னார்கள், அவர் எல்லோரிடமும் சொன்னார்கள்', 'Oru peru kitta sollidulaar, avanga ellorukum sollidulaa'), '📢', { leak: 26, snake: 10 }],
    [L("Changed the plan last minute 'for fun'", '"வேடிக்கைக்கு" என்று கடைசி நிமிடத்தில் திட்டத்தை மாற்றுகிறார்கள்', '"For fun" nu last minute plan-a maathu'), '🎲', { drama: 18, partnerCrime: 10 }],
    [L('Forgot the surprise entirely', 'ஸர்ப்ரைஸ் முழுவதையும் மறந்துவிடுகிறார்கள்', 'Surprise-a fully marandhiduvaanga'), '🫠', { ghosting: 14, caring: -8 }],
  ]),
  q('q23', L(
    'Late-night "are you up?" text. Really it is about...',
    'இரவில் "விழித்திருக்கிறீர்களா?" மெசேஜ். உண்மையில் அது பற்றி...',
    'Late night "are you up?" text. Real-aa adhu pathi...',
  ), [
    [L('A genuine crisis. They needed you', 'உண்மையான சிக்கல். அவர்களுக்கு நீங்கள் தேவைப்பட்டது', 'Real crisis. Avangalukku neenga venum'), '🌙', { caring: 20, loyalty: 12 }],
    [L('A meme they found 4 hours ago', '4 மணி நேரத்திற்கு முன்பு கண்ட ஒரு மீம்', '4 mani munnadi kandha oru meme'), '🧃', { ghosting: 12, drama: 8 }],
    [L('Gossip they had to tell someone', 'யாருக்காவது சொல்ல வேண்டிய கோசை', 'Yarukavathu sollanum nu irundha gossip'), '🤫', { leak: 22, snake: 8 }],
    [L('A plan to do something mildly illegal', 'கொஞ்சம் சட்டவிரோதமான ஏதாவது செய்யும் திட்டம்', 'Konjam illegal-a edhuvum panna plan'), '🕵️', { partnerCrime: 24, loyalty: 8 }],
  ]),
  q('q24', L(
    'If you disappeared for a week, your friend would...',
    'நீங்கள் ஒரு வாரம் மறைந்தால், உங்கள் நண்பர்...',
    'Neenga oru vaaram mizhugama poina, un friend...',
  ), [
    [L('Call everyone. File a report. Bring snacks.', 'எல்லோரையும் அழைப்பார்கள். ஒரு ரிப்போர்ட் போடுவார்கள். ஸ்நாக்ஸ் கொண்டு வருவார்கள்.', 'Elloraiyum call pannu. Report file pannu. Snacks kooda varu.'), '🚨', { caring: 24, loyalty: 20 }],
    [L('Notice after three weeks, maybe', 'மூன்று வாரங்களுக்கு பிறகு கவனிக்கிறார்கள், ஒருவேளை', 'Moonu vaaram apparam notice pannu, maybe'), '🗓️', { ghosting: 24, loyalty: -12 }],
    [L('Assume you are alive and posting stories', 'நீங்கள் உயிருடன் இருந்து ஸ்டோரீஸ் போட்டுக்கொண்டிருக்கிறீர்கள் என்று நினைக்கிறார்கள்', 'Neenga uyir-la irundhu story podra nu nenaikkiraanga'), '📲', { ghosting: 14, snake: 6 }],
    [L('Track you down using very questionable methods', 'மிகவும் சந்தேகத்தக்க முறைகளில் உங்களை கண்டுபிடிக்கிறார்கள்', 'Romba questionable methods-la unna track pannu'), '🗺️', { partnerCrime: 22, snake: 10, caring: 8 }],
  ]),
];

export function pickQuestions(n = 10): Question[] {
  return [...QUESTIONS].sort(() => Math.random() - 0.5).slice(0, n);
}

export function getQuestion(id: string): Question | undefined {
  return QUESTIONS.find((question) => question.id === id);
}