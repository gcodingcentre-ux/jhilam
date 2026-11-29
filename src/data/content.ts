// All content below is SAMPLE / PLACEHOLDER copy. Replace with Jhilam's real content.

export const site = {
  email: 'hello@jhilamgupta.example',
  tagline: { bn: 'গল্প, চা আর অড্ডা', en: 'Stories, chai & adda' },
  socials: [
    { id: 'yt', label: 'YouTube', href: '#', handle: '@jhilamgupta', count: '4.2L', note: { bn: 'সাবস্ক্রাইবার', en: 'subscribers' } },
    { id: 'ig', label: 'Instagram', href: '#', handle: '@jhilam.golpo', count: '2.8L', note: { bn: 'ফলোয়ার', en: 'followers' } },
    { id: 'fb', label: 'Facebook', href: '#', handle: 'Jhilam Gupta', count: '1.1L', note: { bn: 'ফলোয়ার', en: 'followers' } },
    { id: 'tg', label: 'Telegram', href: '#', handle: 'Boi Club', count: '3.8K', note: { bn: 'সদস্য', en: 'members' } },
  ],
}

export const nav = [
  { to: '/about', bn: 'পরিচয়', en: 'About' },
  { to: '/adda', bn: 'অড্ডা', en: 'Adda' },
  { to: '/watch', bn: 'দেখো', en: 'Watch' },
  { to: '/bolo-jhilam', bn: 'বলো ঝিলম', en: 'Bolo Jhilam' },
  { to: '/community', bn: 'আড্ডাঘর', en: 'Community' },
  { to: '/recommends', bn: 'পছন্দের', en: 'Recommends' },
  { to: '/events', bn: 'অনুষ্ঠান', en: 'Events' },
  { to: '/shop', bn: 'দোকান', en: 'Shop' },
  { to: '/contact', bn: 'যোগাযোগ', en: 'Contact' },
]

export const marquee = ['গল্প', 'চা', 'অড্ডা', 'বই', 'কলকাতা', 'ভিডিও', 'ঝালমুড়ি', 'পুজো', 'ট্রাম', 'কফি হাউস']

/* ------------------------------------------------------------------ Adda (blog) */
export const postCats = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'kolkata', bn: 'কলকাতা', en: 'Kolkata' },
  { id: 'food', bn: 'খাওয়াদাওয়া', en: 'Food' },
  { id: 'books', bn: 'বই', en: 'Books' },
  { id: 'life', bn: 'জীবন', en: 'Life' },
  { id: 'travel', bn: 'ঘোরাঘুরি', en: 'Travel' },
]

export const posts = [
  {
    slug: 'college-street-brishtir-dupur',
    cat: 'kolkata',
    date: '2026-11-18',
    read: 6,
    cover: 0,
    title: { bn: 'বৃষ্টির দুপুরে কলেজ স্ট্রিট', en: 'College Street on a Rainy Afternoon' },
    excerpt: {
      bn: 'ভেজা ফুটপাথ, পুরোনো বইয়ের গন্ধ আর কফি হাউসের এক কাপ গরম কফি — এই শহর ঠিক এভাবেই প্রেমে ফেলে।',
      en: 'Wet pavements, the smell of old books and a hot cup at the Coffee House — this is exactly how the city makes you fall in love.',
    },
    body: [
      {
        bn: 'সকাল থেকেই আকাশ গোমড়া ছিল। দুপুরে যখন ঝমঝম করে বৃষ্টি নামল, আমি তখন কলেজ স্ট্রিটের এক বইয়ের দোকানের ত্রিপলের নিচে দাঁড়িয়ে। দোকানদার কাকু বললেন, "বৃষ্টিতে বই কেনার মজাই আলাদা।" আমি আর তর্ক করিনি।',
        en: 'The sky had been sulking since morning. When the rain finally came down in sheets, I was standing under a tarpaulin outside a bookstall on College Street. The shopkeeper said, "Buying books in the rain is a different kind of joy." I did not argue.',
      },
      {
        bn: 'পুরোনো একটা কবিতার বই হাতে নিলাম — মলাট ছেঁড়া, মার্জিনে কারও হাতের লেখা। কে জানে কার ছিল! তবু মনে হলো বইটা যেন আমারই অপেক্ষায় ছিল। দরদাম করলাম না, কিছু জিনিসের দাম হয় না।',
        en: 'I picked up an old poetry book — torn cover, someone’s handwriting in the margins. Who knows whose it was! Yet it felt like it had been waiting for me. I did not bargain; some things are beyond price.',
      },
      {
        bn: 'তারপর কফি হাউসের সিঁড়ি বেয়ে উপরে। চারপাশে তর্ক, হাসি, ধোঁয়া ওঠা কাপ। এই শহরে এখনও কেউ কেউ কোনো তাড়া ছাড়াই আড্ডা দেয় — এটা ভেবেই মনটা ভালো হয়ে গেল।',
        en: 'Then up the stairs of the Coffee House. Arguments, laughter, steaming cups all around. Knowing that in this city some people still sit and talk with no hurry at all made my heart lighter.',
      },
    ],
  },
  {
    slug: 'maayer-haater-luchi',
    cat: 'food',
    date: '2026-11-09',
    read: 4,
    cover: 1,
    title: { bn: 'মায়ের হাতের লুচি আর রবিবারের সকাল', en: 'Maa’s Luchi and Sunday Mornings' },
    excerpt: {
      bn: 'রবিবার মানেই ফুলে ওঠা লুচি, আলুর দম আর রান্নাঘর থেকে ভেসে আসা সেই চেনা গন্ধ।',
      en: 'Sunday means puffed luchi, aloor dom and that familiar aroma drifting out of the kitchen.',
    },
    body: [
      {
        bn: 'আমাদের বাড়িতে রবিবারের সকাল শুরু হতো লুচির শব্দে — কড়াইয়ে তেলের ছ্যাঁক, আর মায়ের গুনগুন গান। বিছানায় শুয়ে সেই শব্দেই বুঝে যেতাম আজ ছুটি।',
        en: 'Sunday mornings at our place began with the sound of luchi — the sizzle of oil in the kadai and Maa humming softly. Lying in bed, that sound alone told me it was a holiday.',
      },
      {
        bn: 'মা বলত, লুচির ময়দা মাখতে হয় ধৈর্য দিয়ে। আজ নিজে বানাতে গিয়ে বুঝি, কথাটা শুধু ময়দার জন্য ছিল না। কিছু জিনিস তাড়াহুড়ো করলে ফোলে না।',
        en: 'Maa used to say dough for luchi must be kneaded with patience. Making it myself today, I realise she was not only talking about dough. Some things simply refuse to puff up when rushed.',
      },
      {
        bn: 'তাই এই রবিবার একটা ছোট্ট নিয়ম — ফোন দূরে, গরম লুচি কাছে। তুমিও চেষ্টা করে দেখো, তারপর আমাকে বোলো কেমন হলো।',
        en: 'So this Sunday, one small rule — phone far away, hot luchi close by. Try it yourself, then tell me how it went.',
      },
    ],
  },
  {
    slug: 'je-panchta-boi-amake-bodle-diyechhe',
    cat: 'books',
    date: '2026-10-30',
    read: 7,
    cover: 3,
    title: { bn: 'যে পাঁচটা বই আমাকে বদলে দিয়েছে', en: 'Five Books That Changed Me' },
    excerpt: {
      bn: 'ছোটবেলার ফেলুদা থেকে বড়বেলার রবীন্দ্রনাথ — আমার বইয়ের তাক থেকে পাঁচটা গল্প।',
      en: 'From childhood Feluda to grown-up Tagore — five stories from my bookshelf.',
    },
    body: [
      {
        bn: 'প্রথমেই বলে রাখি, এটা কোনো "সেরা বইয়ের" তালিকা নয়। এটা সেই বইগুলোর তালিকা, যারা ঠিক সময়ে আমার হাতে এসেছিল।',
        en: 'Let me say upfront, this is not a "best books" list. It is a list of books that reached my hands at exactly the right time.',
      },
      {
        bn: 'ফেলুদা শিখিয়েছে কৌতূহলী হতে, পথের পাঁচালী শিখিয়েছে ছোট ছোট জিনিসে বিস্ময় খুঁজতে, আর নষ্টনীড় শিখিয়েছে — যা মুখে বলা হয় না, তার ওজনই সবচেয়ে বেশি।',
        en: 'Feluda taught me to stay curious, Pather Panchali taught me to find wonder in small things, and Nashtanir taught me that what remains unsaid carries the most weight.',
      },
      {
        bn: 'তোমার জীবনে এমন কোন বই এসেছিল ঠিক সময়ে? কমেন্টে বা "বলো ঝিলম" পাতায় লিখে জানিয়ো।',
        en: 'Which book reached you at exactly the right time? Tell me in the comments or on the "Bolo Jhilam" page.',
      },
    ],
  },
  {
    slug: 'pujor-porer-shunyota',
    cat: 'life',
    date: '2026-10-26',
    read: 5,
    cover: 2,
    title: { bn: 'পুজোর পরের শূন্যতা', en: 'The Emptiness After Pujo' },
    excerpt: {
      bn: 'দশমীর রাতে ঢাক থেমে গেলে শহরটা হঠাৎ বড্ড চুপ হয়ে যায়। সেই নীরবতার গল্প।',
      en: 'When the dhak falls silent on Dashami night, the city turns suddenly quiet. This is a story about that silence.',
    },
    body: [
      {
        bn: 'বিসর্জনের পরের সকালটা আমার কাছে বছরের সবচেয়ে ভারী সকাল। প্যান্ডেল খুলে যাচ্ছে, রাস্তায় ছেঁড়া ফুল, আর বাতাসে ধুনোর হালকা গন্ধ।',
        en: 'The morning after immersion is the heaviest morning of my year. Pandals being dismantled, torn flowers on the road, and a faint smell of dhuno in the air.',
      },
      {
        bn: 'কিন্তু এই শূন্যতাও এক ধরনের ভালোবাসা। যে জিনিসটা চলে গেলে ফাঁকা লাগে, সেটা নিশ্চয়ই খুব আপন ছিল।',
        en: 'But this emptiness is also a kind of love. Whatever leaves a gap when it goes must have been very dear.',
      },
      {
        bn: 'তাই এখন আমি শুধু পরের পুজোর অপেক্ষা গুনি না — মাঝের এই ৩৬৪ দিনকে ছোট ছোট উৎসব বানাই।',
        en: 'So now I do not just count down to the next Pujo — I turn these 364 days in between into little festivals of their own.',
      },
    ],
  },
  {
    slug: 'bhoy-peyeo-shuru-kora',
    cat: 'life',
    date: '2026-09-28',
    read: 5,
    cover: 4,
    title: { bn: 'ভয় পেয়েও শুরু করা', en: 'Starting Even When You’re Scared' },
    excerpt: {
      bn: 'প্রথম ভিডিওটা আপলোড করার আগে আমার হাত কাঁপছিল। আজ সেই কাঁপুনিটাকেই ধন্যবাদ দিই।',
      en: 'My hands trembled before uploading my first video. Today I thank that trembling.',
    },
    body: [
      {
        bn: 'আমার প্রথম ভিডিও দেখেছিল মাত্র বারোজন — তার মধ্যে তিনজন আমার পরিবারের। কিন্তু ওই বারোজনের জন্যই আমি দ্বিতীয় ভিডিওটা বানিয়েছিলাম।',
        en: 'My first video was watched by just twelve people — three of them family. But for those twelve, I made a second one.',
      },
      {
        bn: 'ভয় কখনও পুরো চলে যায় না। শুধু শিখে নিতে হয়, ভয়কে পাশের সিটে বসিয়ে গাড়ি চালাতে।',
        en: 'Fear never fully leaves. You just learn to let it sit in the passenger seat while you drive.',
      },
      {
        bn: 'তুমি যদি কিছু শুরু করার কথা ভাবছ, আজই একটা ছোট্ট পদক্ষেপ নাও। ছোট, কিন্তু সত্যিকারের।',
        en: 'If you have been thinking of starting something, take one small step today. Small, but real.',
      },
    ],
  },
  {
    slug: 'darjeeling-er-kuyashar-sokal',
    cat: 'travel',
    date: '2026-09-12',
    read: 5,
    cover: 1,
    title: { bn: 'দার্জিলিংয়ের এক কুয়াশা-ঢাকা সকাল', en: 'A Mist-Wrapped Morning in Darjeeling' },
    excerpt: {
      bn: 'ঘুম ভাঙতেই জানালার বাইরে শুধু সাদা — মেঘ নিজেই এসে বসে আছে ঘরের পাশে।',
      en: 'I woke to nothing but white outside the window — a cloud had settled right beside the room.',
    },
    body: [
      {
        bn: 'ভোর পাঁচটায় টাইগার হিলের দিকে রওনা দিয়েছিলাম, কিন্তু কুয়াশা আমাদের সঙ্গে খেলতে চাইল। সূর্য উঠল না, তবু কেউ হতাশ হলো না — সবার হাতে গরম চায়ের কাপ।',
        en: 'We set out for Tiger Hill at five in the morning, but the fog wanted to play. The sun never showed, yet nobody was disappointed — everyone had a hot cup of tea in hand.',
      },
      {
        bn: 'পাহাড়ে এসে বুঝি, সব ভ্রমণ গন্তব্যের জন্য নয়। কিছু ভ্রমণ শুধু পথের জন্য।',
        en: 'In the hills I realise not every journey is for the destination. Some are only for the road.',
      },
      {
        bn: 'ফেরার পথে এক দিদির দোকানে মোমো আর আদা-চা। সেই স্বাদ আমার সঙ্গে কলকাতায় ফিরে এসেছে।',
        en: 'On the way back, momos and ginger tea at a didi’s little shop. That taste travelled back to Kolkata with me.',
      },
    ],
  },
]

/* ------------------------------------------------------------------ Watch */
export const videoCats = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'walks', bn: 'কলকাতা ওয়াক', en: 'Kolkata Walks' },
  { id: 'food', bn: 'খাওয়া', en: 'Food' },
  { id: 'books', bn: 'বই-কথা', en: 'Book Talk' },
  { id: 'story', bn: 'গল্পের আসর', en: 'Storytime' },
  { id: 'vlog', bn: 'ভ্লগ', en: 'Vlogs' },
]

export const videos = [
  { id: 'v1', cat: 'walks', dur: '14:22', views: '1.2L', date: '2026-11-22', cover: 0, title: { bn: 'কলেজ স্ট্রিটে একটা পুরো দিন', en: 'A Whole Day on College Street' }, desc: { bn: 'বইপাড়ার গলিতে হারিয়ে যাওয়ার গল্প।', en: 'Getting happily lost in the lanes of the book district.' } },
  { id: 'v2', cat: 'food', dur: '11:05', views: '98K', date: '2026-11-15', cover: 1, title: { bn: '১০০ টাকায় কলকাতার সেরা খাওয়া', en: 'Best Kolkata Eats Under ₹100' }, desc: { bn: 'ঝালমুড়ি থেকে ঘুগনি — পকেট-বান্ধব খাওয়ার তালিকা।', en: 'From jhalmuri to ghugni — a pocket-friendly food trail.' } },
  { id: 'v3', cat: 'books', dur: '09:48', views: '64K', date: '2026-11-08', cover: 3, title: { bn: 'আমার বইয়ের তাক', en: 'My Bookshelf Tour' }, desc: { bn: 'তাকের প্রতিটা বইয়ের পেছনে একটা ছোট্ট গল্প।', en: 'A tiny story behind every book on my shelf.' } },
  { id: 'v4', cat: 'vlog', dur: '18:31', views: '2.4L', date: '2026-10-24', cover: 2, title: { bn: 'পুজো ভ্লগ: ষষ্ঠী থেকে দশমী', en: 'Pujo Vlog: Shashthi to Dashami' }, desc: { bn: 'পাঁচ দিন, বারোটা প্যান্ডেল, অগুনতি আড্ডা।', en: 'Five days, twelve pandals, countless addas.' } },
  { id: 'v5', cat: 'story', dur: '12:10', views: '1.8L', date: '2026-10-10', cover: 4, title: { bn: 'যখন সব ছেড়ে দিতে ইচ্ছে করে', en: 'When You Feel Like Giving Up' }, desc: { bn: 'একটা সত্যি গল্প, আর কয়েকটা ছোট্ট কথা।', en: 'One true story and a few small thoughts.' } },
  { id: 'v6', cat: 'walks', dur: '10:56', views: '77K', date: '2026-09-30', cover: 5, title: { bn: 'ট্রামে চড়ে শহর দেখা', en: 'Seeing the City by Tram' }, desc: { bn: 'ধীরগতির সেই যাত্রা, যা তাড়াহুড়োর শহরকে থামিয়ে দেয়।', en: 'A slow ride that makes a hurried city pause.' } },
  { id: 'v7', cat: 'food', dur: '15:02', views: '1.1L', date: '2026-09-18', cover: 1, title: { bn: 'দিদিমার রান্নাঘর', en: 'Didima’s Kitchen' }, desc: { bn: 'শিলনোড়া, কাঠের উনুন আর অনেকটা স্মৃতি।', en: 'Sil-nora, a wood-fired stove and plenty of memories.' } },
  { id: 'v8', cat: 'books', dur: '13:40', views: '52K', date: '2026-09-05', cover: 0, title: { bn: 'সপ্তাহের বই: ৩টি রিভিউ', en: 'Books of the Week: 3 Reviews' }, desc: { bn: 'ছোট ছোট রিভিউ, কোনো স্পয়লার ছাড়া।', en: 'Short, spoiler-free reviews.' } },
  { id: 'v9', cat: 'story', dur: '16:24', views: '2.0L', date: '2026-08-21', cover: 6, title: { bn: 'ছোট শহরের মেয়ে, বড় শহরে', en: 'Small-Town Girl in a Big City' }, desc: { bn: 'প্রথমবার কলকাতায় আসার সেই এলোমেলো দিনগুলো।', en: 'Those messy first days after moving to Kolkata.' } },
]

export const playlists = [
  { id: 'p1', bn: 'কলকাতা ওয়াক', en: 'Kolkata Walks', n: 24, cover: 0 },
  { id: 'p2', bn: 'রান্নাঘরের গল্প', en: 'Kitchen Stories', n: 17, cover: 1 },
  { id: 'p3', bn: 'বই-কথা', en: 'Book Talk', n: 31, cover: 3 },
  { id: 'p4', bn: 'গল্পের আসর', en: 'Storytime', n: 19, cover: 4 },
]

/* ------------------------------------------------------------------ Bolo Jhilam */
export const qaCats = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'life', bn: 'জীবন', en: 'Life' },
  { id: 'content', bn: 'কনটেন্ট', en: 'Content' },
  { id: 'kolkata', bn: 'কলকাতা', en: 'Kolkata' },
  { id: 'books', bn: 'বই', en: 'Books' },
  { id: 'food', bn: 'খাওয়া', en: 'Food' },
]

export const qa = [
  { id: 'q1', cat: 'content', likes: 248, who: 'Sneha, Burdwan', q: { bn: 'ঝিলমদি, ভিডিও বানানো শুরু করব কীভাবে? আমার ক্যামেরা নেই।', en: 'Jhilamdi, how do I start making videos? I don’t have a camera.' }, a: { bn: 'ফোনই যথেষ্ট! জানালার ধারে দিনের আলোয় বসো, একটা সস্তা ক্লিপ-অন মাইক নাও, আর প্রথমে শুধু একটা বিষয় নিয়ে ৬০ সেকেন্ডের ভিডিও বানাও। নিখুঁত হওয়ার চেয়ে শুরু করাটা জরুরি।', en: 'Your phone is enough! Sit by a window in daylight, get a cheap clip-on mic, and make a 60-second video on a single topic first. Starting matters more than being perfect.' } },
  { id: 'q2', cat: 'life', likes: 412, who: 'Pallab, Kolkata', q: { bn: 'খুব ক্লান্ত লাগলে কীভাবে নিজেকে চাঙ্গা রাখো?', en: 'How do you keep yourself going when you feel drained?' }, a: { bn: 'আমি একটা ছোট্ট নিয়ম মানি — আগে এক কাপ চা, তারপর দশ মিনিটের হাঁটা, তারপর সিদ্ধান্ত। ক্লান্তির সময় বড় সিদ্ধান্ত নিই না। আর অনেক দিন ধরে এমন লাগলে প্রিয় কারও সঙ্গে বা বিশেষজ্ঞের সঙ্গে কথা বলা ভালো।', en: 'I follow a tiny rule — tea first, then a ten-minute walk, then decisions. I don’t make big decisions when drained. And if it lasts a long time, talking to someone close or a professional really helps.' } },
  { id: 'q3', cat: 'kolkata', likes: 189, who: 'Arka, Howrah', q: { bn: 'কলকাতার সেরা কাঠি রোল কোথায় পাব?', en: 'Where can I find the best kathi roll in Kolkata?' }, a: { bn: 'এই প্রশ্নে বন্ধুত্ব ভেঙে যেতে পারে! আমার নিয়ম: যে দোকানে লাইন সবচেয়ে লম্বা, সেখানে যাও। আর সবচেয়ে ভালো রোল হয় রাত ন’টার পর, যখন খিদেটাও সবচেয়ে সৎ।', en: 'Friendships can break over this one! My rule: go where the queue is longest. The best rolls happen after nine at night, when hunger is at its most honest.' } },
  { id: 'q4', cat: 'books', likes: 301, who: 'Mitali, Siliguri', q: { bn: 'বই পড়ার অভ্যাস ফিরিয়ে আনব কীভাবে?', en: 'How do I get back into the habit of reading?' }, a: { bn: 'রোজ মাত্র ১০ পাতা। বই বিছানার পাশে রাখো, ফোন অন্য ঘরে। আর যে বই ভালো লাগছে না, নির্দ্বিধায় ছেড়ে দাও — পাঠক হতে প্রতিটা বই শেষ করতে হয় না।', en: 'Just 10 pages a day. Keep the book by your bed and the phone in another room. And drop any book you are not enjoying — you do not have to finish every book to be a reader.' } },
  { id: 'q5', cat: 'content', likes: 276, who: 'Rahul, Durgapur', q: { bn: 'কমেন্টে নেগেটিভ কথা এলে কী করো?', en: 'What do you do about negative comments?' }, a: { bn: 'প্রথমে একটা গভীর শ্বাস। তারপর নিজেকে জিজ্ঞেস করি — এতে কি শেখার কিছু আছে? থাকলে নিই, না থাকলে মুছে দিই। আমার পাতা আমার বাড়ির মতো, সবাইকে ঢুকতে দিতে হবে এমন নয়।', en: 'First a deep breath. Then I ask: is there anything to learn here? If yes, I take it; if not, I delete it. My page is like my home — not everyone has to be let in.' } },
  { id: 'q6', cat: 'life', likes: 355, who: 'Ankita, Bankura', q: { bn: 'ছোট শহর থেকে কলকাতায় এসে একা লাগছে। কী করব?', en: 'I moved from a small town to Kolkata and feel lonely. What should I do?' }, a: { bn: 'আমারও এমন হয়েছিল। পাড়ার চায়ের দোকান, লাইব্রেরি বা কোনো আড্ডা-গ্রুপ — যেকোনো একটা জায়গায় নিয়মিত যাও। শহর চেনা হয় মানুষের মুখ চিনে চিনে।', en: 'I felt the same once. Pick one regular spot — a neighbourhood tea stall, a library or an adda group — and show up. A city becomes familiar one face at a time.' } },
  { id: 'q7', cat: 'kolkata', likes: 167, who: 'Sayan, Pune', q: { bn: 'প্রথমবার কলকাতায় এলে কোন তিনটে জায়গা দেখব?', en: 'Which three places should a first-timer see in Kolkata?' }, a: { bn: 'কলেজ স্ট্রিট, প্রিন্সেপ ঘাটের সন্ধ্যা, আর ট্রামে চড়ে একটা লম্বা যাত্রা। বাকি সব এই তিনটের ফাঁকে ফাঁকে হয়ে যাবে।', en: 'College Street, an evening at Prinsep Ghat, and one long tram ride. Everything else will fit in between.' } },
  { id: 'q8', cat: 'food', likes: 223, who: 'Ishita, Kolkata', q: { bn: 'নলেন গুড়ের সন্দেশ কি বাড়িতে বানানো যায়?', en: 'Can I make nolen gur sandesh at home?' }, a: { bn: 'অবশ্যই! তাজা ছানা, ভালো নলেন গুড় আর অনেকটা ধৈর্য। গুড় বেশি গরম করলে স্বাদ পুড়ে যায়, তাই আঁচ কম রেখো। আমার রেসিপি ভিডিও শিগগিরই আসছে।', en: 'Of course! Fresh chhena, good nolen gur and plenty of patience. Overheating the jaggery burns the flavour, so keep the flame low. My recipe video is coming soon.' } },
]

/* ------------------------------------------------------------------ Community */
export const communityStats = [
  { n: '12,400+', bn: 'আড্ডাবাজ', en: 'Adda-baaz members' },
  { n: '38', bn: 'শহরে ছড়িয়ে', en: 'Cities represented' },
  { n: '520', bn: 'বইয়ের আলোচনা', en: 'Book threads' },
  { n: '7', bn: 'মিটআপ এ পর্যন্ত', en: 'Meetups so far' },
]

export const channels = [
  { id: 'c1', icon: 'chat', bn: 'আড্ডা ঘর', en: 'Adda Ghor', via: 'WhatsApp', blurb: { bn: 'রোজকার খোশগল্প, ছবি আর মজার মিম।', en: 'Daily banter, photos and silly memes.' }, members: '6,200', cover: 0 },
  { id: 'c2', icon: 'book', bn: 'বই ক্লাব', en: 'Boi Club', via: 'Telegram', blurb: { bn: 'প্রতি মাসে একটা বই, একটা আলোচনা।', en: 'One book, one discussion, every month.' }, members: '3,800', cover: 3 },
  { id: 'c3', icon: 'spark', bn: 'ক্রিয়েটরদের চা-টেবিল', en: 'Creators’ Chai-Table', via: 'Discord', blurb: { bn: 'নতুন ক্রিয়েটরদের জন্য ফিডব্যাক আর পরামর্শ।', en: 'Feedback and advice for new creators.' }, members: '2,400', cover: 2 },
]

export const challenge = {
  week: 48,
  title: { bn: 'পাড়ার গল্প — ১০০ শব্দে', en: 'Neighbourhood Tale — in 100 Words' },
  body: { bn: 'তোমার পাড়ার একজন মানুষকে নিয়ে ঠিক ১০০ শব্দে একটা গল্প লেখো। সেরা তিনটে গল্প আমি আমার ভিডিওতে পড়ব!', en: 'Write a story in exactly 100 words about one person from your neighbourhood. I will read the best three on my next video!' },
  ends: '2026-12-06',
}

export const guidelines = [
  { bn: 'আগে শোনো, তারপর বলো', en: 'Listen first, then speak' },
  { bn: 'তর্ক হোক, অসম্মান নয়', en: 'Debate freely, disrespect never' },
  { bn: 'নিজের গল্প বলো, অন্যের গল্প সম্মান করো', en: 'Share your story, respect others’' },
  { bn: 'বিজ্ঞাপন বা স্প্যামের জায়গা এটা নয়', en: 'No ads or spam, please' },
]

export const spotlights = [
  { id: 's1', name: 'Ritika Sen', from: 'Siliguri', cover: 1, quote: { bn: 'এই আড্ডায় এসে প্রথমবার মনে হলো, আমার মতো আরও অনেকে আছে।', en: 'This adda was the first place I felt there were many others like me.' } },
  { id: 's2', name: 'Arnab Das', from: 'Durgapur', cover: 3, quote: { bn: 'বই ক্লাবের জন্যই আমি আবার পড়তে শুরু করেছি।', en: 'The book club is why I started reading again.' } },
  { id: 's3', name: 'Moumita Paul', from: 'Howrah', cover: 0, quote: { bn: 'ক্রিয়েটরদের টেবিলে পাওয়া ফিডব্যাকে আমার প্রথম ভিডিও বদলে গেছে।', en: 'Feedback from the creators’ table transformed my first video.' } },
]

export const wall = [
  { bn: 'ঝিলমদির ভিডিও দেখে মায়ের সঙ্গে ফের লুচি বানালাম। মা কেঁদে ফেলল।', en: 'Watched Jhilamdi’s video and made luchi with Maa again. She teared up.', who: 'Poulami' },
  { bn: 'ট্রামের ভিডিওটা দেখে আজ অফিস যাওয়ার পথে ট্রামেই উঠলাম!', en: 'After the tram video, I took the tram to office today!', who: 'Debojyoti' },
  { bn: 'একটা সাধারণ আড্ডা যে এত আপন হতে পারে, জানতাম না।', en: 'Never knew an ordinary adda could feel this much like home.', who: 'Tanusree' },
  { bn: 'বই ক্লাবের নলেন গুড়ের মিটআপ — সেরা সন্ধে!', en: 'The nolen-gur meetup of the book club — the best evening!', who: 'Subhajit' },
]

/* ------------------------------------------------------------------ Recommends */
export const recCats = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'books', bn: 'বই', en: 'Books' },
  { id: 'films', bn: 'সিনেমা', en: 'Films' },
  { id: 'music', bn: 'গান', en: 'Music' },
  { id: 'eats', bn: 'খাওয়া', en: 'Eats' },
  { id: 'places', bn: 'ঘোরা', en: 'Places' },
  { id: 'things', bn: 'টুকিটাকি', en: 'Little Things' },
]

export const recs = [
  { id: 'r1', cat: 'books', cover: 3, title: { bn: 'পথের পাঁচালী', en: 'Pather Panchali' }, by: { bn: 'বিভূতিভূষণ বন্দ্যোপাধ্যায়', en: 'Bibhutibhushan Bandyopadhyay' }, mood: { bn: 'মন-কেমন', en: 'Wistful' }, note: { bn: 'অপু-দুর্গার চোখে দেখা পৃথিবীটা আজও অবাক করে।', en: 'The world through Apu and Durga’s eyes still astonishes.' } },
  { id: 'r2', cat: 'books', cover: 0, title: { bn: 'ফেলুদা সমগ্র', en: 'The Feluda Stories' }, by: { bn: 'সত্যজিৎ রায়', en: 'Satyajit Ray' }, mood: { bn: 'রোমাঞ্চ', en: 'Thrilling' }, note: { bn: 'যে কোনো বয়সে পড়া যায়। আমি প্রতি বছর অন্তত একটা আবার পড়ি।', en: 'Readable at any age. I reread at least one every year.' } },
  { id: 'r3', cat: 'books', cover: 4, title: { bn: 'নষ্টনীড়', en: 'Nashtanir' }, by: { bn: 'রবীন্দ্রনাথ ঠাকুর', en: 'Rabindranath Tagore' }, mood: { bn: 'গভীর', en: 'Deep' }, note: { bn: 'অল্প কথায় অনেক কিছু না-বলা থাকে এই গল্পে।', en: 'So much is left unsaid in so few words.' } },
  { id: 'r4', cat: 'films', cover: 2, title: { bn: 'চারুলতা', en: 'Charulata (1964)' }, by: { bn: 'সত্যজিৎ রায়', en: 'Satyajit Ray' }, mood: { bn: 'ধীর-লয়', en: 'Slow-burn' }, note: { bn: 'দোলনায় দোল খাওয়ার দৃশ্যটা দেখে আজও বুক কাঁপে।', en: 'The swing scene still makes my heart flutter.' } },
  { id: 'r5', cat: 'films', cover: 1, title: { bn: 'গুপি গাইন বাঘা বাইন', en: 'Goopy Gyne Bagha Byne (1969)' }, by: { bn: 'সত্যজিৎ রায়', en: 'Satyajit Ray' }, mood: { bn: 'আনন্দের', en: 'Joyful' }, note: { bn: 'মন খারাপের দিনে এই সিনেমা আমার ওষুধ।', en: 'My medicine for gloomy days.' } },
  { id: 'r6', cat: 'music', cover: 5, title: { bn: 'হেমন্ত মুখোপাধ্যায়ের রবীন্দ্রসংগীত', en: 'Hemanta Mukherjee’s Rabindrasangeet' }, by: { bn: 'শিল্পী: হেমন্ত মুখোপাধ্যায়', en: 'Artist: Hemanta Mukherjee' }, mood: { bn: 'শান্ত', en: 'Calm' }, note: { bn: 'বৃষ্টির সন্ধ্যায় চা আর এই গান — আর কিছু লাগে না।', en: 'Tea and these songs on a rainy evening — nothing more needed.' } },
  { id: 'r7', cat: 'eats', cover: 1, title: { bn: 'নলেন গুড়ের সন্দেশ', en: 'Nolen Gur Sandesh' }, by: { bn: 'শীতের মরসুমি', en: 'A winter-only treat' }, mood: { bn: 'মিষ্টি', en: 'Sweet' }, note: { bn: 'শীত এলেই আমার প্রথম খোঁজ — তাজা গুড়ের গন্ধ।', en: 'First thing I hunt for every winter — that fresh-jaggery fragrance.' } },
  { id: 'r8', cat: 'eats', cover: 0, title: { bn: 'পাড়ার মোড়ের ঝালমুড়ি', en: 'Street-Corner Jhalmuri' }, by: { bn: 'যেকোনো পাড়া, যেকোনো বিকেল', en: 'Any neighbourhood, any evening' }, mood: { bn: 'ঝাল-টক', en: 'Tangy' }, note: { bn: 'বেশি করে সর্ষের তেল, আর একটু বেশি ঝাল — আমার অর্ডার।', en: 'Extra mustard oil, a little more spice — my standard order.' } },
  { id: 'r9', cat: 'places', cover: 3, title: { bn: 'কলেজ স্ট্রিট বইপাড়া', en: 'College Street Book District' }, by: { bn: 'কলকাতা', en: 'Kolkata' }, mood: { bn: 'হারিয়ে যাওয়ার', en: 'Get-lost-in' }, note: { bn: 'ঘড়ি ছাড়া যান। তিন ঘণ্টা মনে হবে তিন মিনিট।', en: 'Go without a watch. Three hours will feel like three minutes.' } },
  { id: 'r10', cat: 'places', cover: 1, title: { bn: 'প্রিন্সেপ ঘাটের সন্ধ্যা', en: 'Evenings at Prinsep Ghat' }, by: { bn: 'কলকাতা', en: 'Kolkata' }, mood: { bn: 'নিরিবিলি', en: 'Peaceful' }, note: { bn: 'গঙ্গার হাওয়া আর ডুবন্ত সূর্য — বিনা পয়সার থেরাপি।', en: 'Ganga breeze and a setting sun — free therapy.' } },
  { id: 'r11', cat: 'things', cover: 4, title: { bn: 'পকেট নোটবুক', en: 'A Pocket Notebook' }, by: { bn: 'আমার সবচেয়ে কাজের জিনিস', en: 'My most useful thing' }, mood: { bn: 'কাজের', en: 'Useful' }, note: { bn: 'সেরা আইডিয়াগুলো ট্রামে বসেই আসে। লিখে রাখো।', en: 'The best ideas arrive on the tram. Write them down.' } },
  { id: 'r12', cat: 'things', cover: 2, title: { bn: 'মাটির ভাঁড়ে চা', en: 'Chai in a Clay Bhaar' }, by: { bn: 'একদম সাধারণ বিলাসিতা', en: 'The simplest luxury' }, mood: { bn: 'মাটির গন্ধ', en: 'Earthy' }, note: { bn: 'মাটির সোঁদা গন্ধে চায়ের স্বাদ দ্বিগুণ হয়ে যায়।', en: 'The earthy smell doubles the taste of tea.' } },
]

/* ------------------------------------------------------------------ Events */
export const eventTypes = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'live', bn: 'লাইভ', en: 'Live' },
  { id: 'workshop', bn: 'ওয়ার্কশপ', en: 'Workshops' },
  { id: 'meetup', bn: 'মিটআপ', en: 'Meetups' },
  { id: 'online', bn: 'অনলাইন', en: 'Online' },
]

export const events = [
  { id: 'e1', date: '2026-12-06', time: '7:00 PM', type: 'online', city: { bn: 'অনলাইন', en: 'Online' }, venue: 'Live on YouTube', price: 0, status: 'free', title: { bn: 'বলো ঝিলম — লাইভ প্রশ্নোত্তর', en: 'Bolo Jhilam — Live Q&A' }, blurb: { bn: 'তোমাদের প্রশ্ন, আমার সরাসরি উত্তর। চায়ের কাপ হাতে চলে এসো।', en: 'Your questions, my live answers. Bring your cup of chai.' } },
  { id: 'e2', date: '2026-12-13', time: '5:30 PM', type: 'live', city: { bn: 'কলকাতা', en: 'Kolkata' }, venue: 'The Chai Loft, Gariahat (sample venue)', price: 399, status: 'few', title: { bn: 'অড্ডা লাইভ: শীতের সংস্করণ', en: 'Adda Live: Winter Edition' }, blurb: { bn: 'গল্প, গান, কবিতা আর অনেক আড্ডা — এক সন্ধ্যায়।', en: 'Stories, songs, poems and plenty of adda — one evening.' } },
  { id: 'e3', date: '2026-12-20', time: '11:00 AM', type: 'workshop', city: { bn: 'কলকাতা', en: 'Kolkata' }, venue: 'Studio Barandah, Salt Lake (sample venue)', price: 799, status: 'open', title: { bn: 'গল্প থেকে স্ক্রিন — ক্রিয়েটর ওয়ার্কশপ', en: 'Story to Screen — Creator Workshop' }, blurb: { bn: 'আইডিয়া থেকে এডিট পর্যন্ত, হাতেকলমে শেখা। মাত্র ৩০টি আসন।', en: 'Hands-on from idea to edit. Only 30 seats.' } },
  { id: 'e4', date: '2027-01-10', time: '4:00 PM', type: 'meetup', city: { bn: 'কলকাতা', en: 'Kolkata' }, venue: 'Park Street area (to be announced)', price: 0, status: 'free', title: { bn: 'নলেন গুড় মিটআপ', en: 'Nolen Gur Meetup' }, blurb: { bn: 'পাঠকদের সঙ্গে খোলা আড্ডা, সঙ্গে ঘরোয়া সন্দেশ।', en: 'An open adda with readers, with homemade sandesh.' } },
  { id: 'e5', date: '2027-01-24', time: '6:00 PM', type: 'live', city: { bn: 'শিলিগুড়ি', en: 'Siliguri' }, venue: 'Hall to be announced', price: 299, status: 'open', title: { bn: 'অড্ডা লাইভ: উত্তরবঙ্গ', en: 'Adda Live: North Bengal' }, blurb: { bn: 'প্রথমবার পাহাড়ের কাছে! আসছি তোমাদের শহরে।', en: 'First time close to the hills! Coming to your city.' } },
  { id: 'e6', date: '2027-02-06', time: '3:00 PM', type: 'meetup', city: { bn: 'কলকাতা', en: 'Kolkata' }, venue: 'Book fair grounds (tentative)', price: 0, status: 'free', title: { bn: 'বইমেলায় দেখা হবে', en: 'Meet at the Book Fair' }, blurb: { bn: 'সই, ছবি আর অনেক বই-গল্প। সময় ও স্থান সম্ভাব্য।', en: 'Signings, photos and lots of book-talk. Time and place tentative.' } },
]

export const pastEvents = [
  { id: 'pe1', date: '2026-10-18', title: { bn: 'পুজো আড্ডা ২০২৬', en: 'Pujo Adda 2026' }, city: { bn: 'কলকাতা', en: 'Kolkata' }, note: { bn: '৩০০ জন, এক ছাদ, অনেক হাসি।', en: '300 people, one roof, endless laughter.' }, cover: 2 },
  { id: 'pe2', date: '2026-08-15', title: { bn: 'স্বাধীনতা দিবসের গল্পের আসর', en: 'Independence Day Storytelling' }, city: { bn: 'দুর্গাপুর', en: 'Durgapur' }, note: { bn: 'ছোটদের সঙ্গে গল্পের এক সকাল।', en: 'A morning of stories with children.' }, cover: 1 },
  { id: 'pe3', date: '2026-06-07', title: { bn: 'বর্ষার কবিতা-সন্ধ্যা', en: 'Monsoon Poetry Evening' }, city: { bn: 'কলকাতা', en: 'Kolkata' }, note: { bn: 'বৃষ্টি আর কবিতা — এর চেয়ে ভালো মিল আর কী?', en: 'Rain and poetry — what better pairing?' }, cover: 4 },
]

/* ------------------------------------------------------------------ Shop */
export const shopCats = [
  { id: 'all', bn: 'সব', en: 'All' },
  { id: 'merch', bn: 'মার্চ', en: 'Merch' },
  { id: 'stationery', bn: 'স্টেশনারি', en: 'Stationery' },
  { id: 'digital', bn: 'ডিজিটাল', en: 'Digital' },
]

export const products = [
  { id: 'pr1', cat: 'merch', price: 449, cover: 1, badge: { bn: 'বেস্টসেলার', en: 'Bestseller' }, name: { bn: 'চা-বিলাসী মাগ', en: 'Chai-Bilashi Mug' }, desc: { bn: 'সিরামিকের মাগ, হাতে-আঁকা ডুডল।', en: 'Ceramic mug with hand-drawn doodles.' } },
  { id: 'pr2', cat: 'merch', price: 599, cover: 0, name: { bn: 'অড্ডা টোট ব্যাগ', en: 'Adda Tote Bag' }, desc: { bn: 'মোটা কটন ক্যানভাস, বই ভরার মতো বড়।', en: 'Thick cotton canvas, roomy enough for books.' } },
  { id: 'pr3', cat: 'stationery', price: 349, cover: 4, name: { bn: 'ঝিলমের ডুডল নোটবুক', en: 'Jhilam’s Doodle Notebook' }, desc: { bn: '১২০ পাতা, ডটেড, প্রতি পাতায় ছোট্ট ডুডল।', en: '120 dotted pages with a tiny doodle on each.' } },
  { id: 'pr4', cat: 'stationery', price: 199, cover: 2, badge: { bn: 'নতুন', en: 'New' }, name: { bn: 'স্টিকার প্যাক', en: 'Sticker Pack' }, desc: { bn: '১২টি বাংলা অক্ষর আর কলকাতা-ডুডল স্টিকার।', en: '12 Bengali lettering and Kolkata-doodle stickers.' } },
  { id: 'pr5', cat: 'merch', price: 899, cover: 3, name: { bn: 'বাংলা অক্ষর টি-শার্ট', en: 'Bangla Lettering Tee' }, desc: { bn: 'নরম কটন, ঢিলেঢালা ফিট। S থেকে XXL।', en: 'Soft cotton, relaxed fit. Sizes S to XXL.' } },
  { id: 'pr6', cat: 'stationery', price: 249, cover: 5, name: { bn: 'কলকাতা পোস্টকার্ড সেট', en: 'Kolkata Postcard Set' }, desc: { bn: '৮টি ইলাস্ট্রেটেড পোস্টকার্ড — ট্রাম, ঘাট, কফি হাউস।', en: '8 illustrated postcards — tram, ghat, coffee house.' } },
  { id: 'pr7', cat: 'digital', price: 299, cover: 6, name: { bn: 'ভিডিও প্ল্যানার (PDF)', en: 'Video Planner (PDF)' }, desc: { bn: 'আইডিয়া থেকে আপলোড — ছাপিয়ে নিন বা ট্যাবলেটে ব্যবহার করুন।', en: 'Idea to upload — print it or use it on a tablet.' } },
  { id: 'pr8', cat: 'digital', price: 399, cover: 4, badge: { bn: 'সীমিত', en: 'Limited' }, name: { bn: 'বলো ঝিলম জিন, ভলিউম ১', en: 'Bolo Jhilam Zine, Vol. 1' }, desc: { bn: 'পাঠকের সেরা প্রশ্ন আর আমার উত্তর — ডিজিটাল জিন।', en: 'Best reader questions and my answers — a digital zine.' } },
]

/* ------------------------------------------------------------------ About */
export const timeline = [
  { year: '2016', title: { bn: 'প্রথম ব্লগ', en: 'First blog' }, body: { bn: 'কলেজের লাইব্রেরিতে বসে লেখা শুরু।', en: 'Began writing from the college library.' } },
  { year: '2018', title: { bn: 'প্রথম ভিডিও', en: 'First video' }, body: { bn: 'দেখেছিল বারোজন। শুরুটা ওখান থেকেই।', en: 'Twelve people watched. It all began there.' } },
  { year: '2020', title: { bn: 'গল্পের আসর', en: 'Storytime series' }, body: { bn: 'ঘরবন্দি দিনগুলোয় রোজ একটা করে গল্প।', en: 'One story a day through the lockdown.' } },
  { year: '2022', title: { bn: 'আড্ডাঘর শুরু', en: 'Adda Ghor begins' }, body: { bn: 'পাঠকদের নিয়ে প্রথম কমিউনিটি।', en: 'The first community of readers.' } },
  { year: '2024', title: { bn: 'প্রথম লাইভ অনুষ্ঠান', en: 'First live event' }, body: { bn: 'সামনাসামনি আড্ডা — স্বপ্ন সত্যি।', en: 'Face-to-face adda — a dream come true.' } },
  { year: '2026', title: { bn: 'নতুন বাড়ি: এই ওয়েবসাইট', en: 'A new home: this website' }, body: { bn: 'সব গল্প, সব আড্ডা এক ঠিকানায়।', en: 'Every story and every adda under one roof.' } },
]

export const facts = [
  { bn: 'চা: দুধ-চিনি ছাড়া নয়, কখনও না', en: 'Chai: never without milk and sugar' },
  { bn: 'প্রিয় ঋতু: শীত (নলেন গুড়ের জন্য)', en: 'Favourite season: winter (for nolen gur)' },
  { bn: 'প্রিয় যানবাহন: ট্রাম', en: 'Favourite ride: the tram' },
  { bn: 'পড়ছি এখন: একটা পুরোনো কবিতার বই', en: 'Reading now: an old poetry book' },
]

export const whatIDo = [
  { id: 'w1', to: '/watch', bn: 'ভিডিও', en: 'Videos', body: { bn: 'কলকাতার পথে-ঘাটে, রান্নাঘরে আর বইয়ের তাকে ঘুরে বেড়ানো।', en: 'Wandering Kolkata’s streets, kitchens and bookshelves.' }, cover: 0 },
  { id: 'w2', to: '/adda', bn: 'লেখা', en: 'Writing', body: { bn: 'ছোট ছোট গদ্য — মন ভালো করার, মন কেমন করার।', en: 'Short essays that comfort and ache in equal measure.' }, cover: 1 },
  { id: 'w3', to: '/bolo-jhilam', bn: 'প্রশ্নোত্তর', en: 'Q&A', body: { bn: 'তোমাদের প্রশ্ন, আমার খোলামেলা উত্তর।', en: 'Your questions, my honest answers.' }, cover: 4 },
  { id: 'w4', to: '/community', bn: 'কমিউনিটি', en: 'Community', body: { bn: 'যেখানে আড্ডা কখনও থামে না।', en: 'Where the adda never stops.' }, cover: 2 },
]

export const faqs = [
  { q: { bn: 'ব্র্যান্ড কোলাবোরেশনের জন্য কীভাবে যোগাযোগ করব?', en: 'How do I reach out for a brand collaboration?' }, a: { bn: 'ফর্মে "কোলাবোরেশন" বেছে নিয়ে আপনার ব্র্যান্ড আর আইডিয়ার কথা লিখুন। আমি এমন কাজই করি, যা আমার পাঠকদের সত্যিই কাজে লাগবে।', en: 'Choose "Collaboration" in the form and share your brand and idea. I only take on work that genuinely helps my readers.' } },
  { q: { bn: 'আমার ইভেন্টে কি আপনি অতিথি হিসেবে আসবেন?', en: 'Would you attend my event as a guest?' }, a: { bn: 'চেষ্টা করব! তারিখ, শহর আর অনুষ্ঠানের ধরন জানিয়ে লিখুন — যত আগে জানাবেন, তত ভালো।', en: 'I will try! Write with the date, city and type of event — the earlier the better.' } },
  { q: { bn: 'মিডিয়া কিট কোথায় পাব?', en: 'Where can I get the media kit?' }, a: { bn: 'ফর্মে "প্রেস" বেছে নিন, আমরা মিডিয়া কিট ইমেইলে পাঠিয়ে দেব।', en: 'Choose "Press" in the form and we will email you the media kit.' } },
  { q: { bn: 'উত্তর পেতে কত দিন লাগে?', en: 'How long does a reply take?' }, a: { bn: 'সাধারণত ৩–৫ কর্মদিবস। প্রতিটা বার্তা আমি নিজে পড়ি।', en: 'Usually 3–5 working days. I read every message myself.' } },
]

/* ------------------------------------------------------------------ Homepage extras (sample) */
export const askTopics = [
  { id: 'life', bn: 'জীবন', en: 'Life' },
  { id: 'content', bn: 'কনটেন্ট', en: 'Content' },
  { id: 'kolkata', bn: 'কলকাতা', en: 'Kolkata' },
  { id: 'books', bn: 'বই', en: 'Books' },
  { id: 'food', bn: 'খাওয়া', en: 'Food' },
]

export const askPrompts = {
  bn: ['যেমন: প্রথমবার কলকাতায় এলে কোথায় খাব?', 'যেমন: লেখার অভ্যাস কীভাবে তৈরি করব?', 'যেমন: ভিডিওর আইডিয়া ফুরিয়ে গেলে কী করো?'],
  en: ['e.g. Where should I eat on my first trip to Kolkata?', 'e.g. How do I build a writing habit?', 'e.g. What do you do when you run out of video ideas?'],
}

export const newsletter = {
  day: { bn: 'প্রতি রবিবার সকাল ৮টা', en: 'Every Sunday, 8 AM' },
  readers: '9,600+',
  perks: [
    { bn: 'সপ্তাহের একটা ছোট্ট গল্প', en: 'One short story each week' },
    { bn: 'নতুন ভিডিও আর বইয়ের খবর, আগেভাগে', en: 'Early word on videos and books' },
    { bn: 'শুধু পাঠকদের জন্য ইভেন্টের টিকিট', en: 'First dibs on event tickets' },
  ],
  latestIssue: { n: 84, title: { bn: 'শীতের প্রথম সকাল আর নলেন গুড়ের গন্ধ', en: 'The first winter morning and the smell of nolen gur' } },
}

export const eventStatus = {
  free: { bn: 'বিনামূল্যে', en: 'Free entry' },
  few: { bn: 'আসন প্রায় শেষ', en: 'Few seats left' },
  open: { bn: 'টিকিট খোলা', en: 'Tickets open' },
} as const
