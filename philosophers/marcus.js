// Still Wisdom — Marcus Aurelius
// Complete replacement for philosophers/marcus.js.
// 100 distinct passages, including the 12 previously supplied.
// Quotations: George Long's public-domain translation of Meditations.
// All displayed passages are labelled as excerpts.
// Reflections: original modern commentary, not words written by Marcus.
// Image paths are relative to index.html, not this JavaScript file.
// Do not append the previous marcus.quotes.push(...) block.

const marcus = {
  "name": "Marcus Aurelius",
  "image": "images/marcus.jpg",
  "background": "images/marcus-background.jpg",
  "dates": "121–180 CE · Roman emperor and Stoic philosopher",
  "intro": "An emperor who used philosophy to examine his own conduct, Marcus Aurelius is remembered for the personal reflections now known as Meditations.",
  "sections": [
    {
      "title": "Early life and education",
      "text": "Marcus was born in 121 CE. He received extensive instruction in rhetoric and philosophy, and Stoic teachers helped shape his understanding of character and duty. He was adopted by Antoninus Pius in 138, placing him in the imperial succession."
    },
    {
      "title": "Becoming emperor",
      "text": "When Antoninus Pius died in 161, Marcus became emperor. He initially ruled alongside Lucius Verus. Imperial life brought immense responsibilities, and his philosophical practice developed within the demands of governing rather than apart from them."
    },
    {
      "title": "The Meditations",
      "text": "His surviving philosophical writings are personal notes, written in Greek, now collected as Meditations. They were apparently intended primarily for his own moral improvement. Their recurring reminders concern justice, mortality, the examination of judgments, and patience toward other people."
    },
    {
      "title": "How he understood Stoicism",
      "text": "For Marcus, philosophy was a discipline to practise. He tried to distinguish moral character from external circumstances and to remember his place within a larger human community. His repeated instructions to himself reveal an ongoing effort to live by these principles."
    },
    {
      "title": "Death and legacy",
      "text": "Marcus ruled until his death in 180. His Meditations survived to become an influential record of philosophical self-examination. They offer access to the inner practice of a powerful ruler, though his personal ideals should not be treated as proof that every imperial action lived up to them."
    }
  ],
  "sources": [
    {
      "label": "Stanford Encyclopedia of Philosophy — Marcus Aurelius",
      "url": "https://plato.stanford.edu/entries/marcus-aurelius/"
    },
    {
      "label": "Internet Encyclopedia of Philosophy — Marcus Aurelius",
      "url": "https://iep.utm.edu/marcus-aurelius/"
    },
    {
      "label": "Meditations — George Long translation (public-domain text)",
      "url": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm"
    }
  ],
  "quotes": [
    {
      "id": "marcus-12-17",
      "quote": "If it is not right, do not do it: if it is not true, do not say it.",
      "source": "Meditations 12.17 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm",
      "reflection": "Before your next decision, pause. Choose an action you believe is right and words you know are honest. What would that look like in the situation on your mind?"
    },
    {
      "id": "marcus-06-06",
      "quote": "The best way of avenging thyself is not to become like [the wrong-doer].",
      "source": "Meditations 6.6 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._6",
      "reflection": "Someone else's behaviour does not have to become your own. Set a boundary or challenge unfairness while protecting your character. Choose a response you will respect tomorrow."
    },
    {
      "id": "marcus-10-16",
      "quote": "No longer talk at all about the kind of man that a good man ought to be, but be such.",
      "source": "Meditations 10.16 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._16",
      "reflection": "You do not need a perfect plan to practise your values. Choose one small action that expresses the person you want to become, and give it ten minutes today."
    },
    {
      "id": "marcus-06-54",
      "quote": "That which is not good for the swarm, neither is it good for the bee.",
      "source": "Meditations 6.54 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._54",
      "reflection": "Your life is connected to other people's lives. Consider a choice that supports both your well-being and the people around you. A fair solution can include your needs too."
    },
    {
      "id": "marcus-07-59",
      "quote": "Look within. Within is the fountain of good, and it will ever bubble up, if thou wilt ever dig.",
      "source": "Meditations 7.59 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._59",
      "reflection": "Before seeking approval, consider your own values. What do you already recognise as an honest, fair, or compassionate next step? Give that judgment some attention."
    },
    {
      "id": "marcus-04-17",
      "quote": "While thou livest, while it is in thy power, be good.",
      "source": "Meditations 4.17 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._17",
      "reflection": "You do not have to settle your whole future today. There is one opportunity to act well in front of you now. Offer kindness, keep a promise, or begin a meaningful task."
    },
    {
      "id": "marcus-08-33",
      "quote": "Receive [wealth or prosperity] without arrogance; and be ready to let it go.",
      "source": "Meditations 8.33 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm",
      "reflection": "Enjoy what is going well without making it the measure of your worth. Name something you appreciate, then a quality you can practise even when circumstances change."
    },
    {
      "id": "marcus-07-18",
      "quote": "Is any man afraid of change? Why, what can take place without change?",
      "source": "Meditations 7.18 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._18",
      "reflection": "An unfamiliar situation can feel uncomfortable before it feels possible. Acknowledge that discomfort and take a careful step. What small adjustment would help you meet this change?"
    },
    {
      "id": "marcus-06-48",
      "quote": "When thou wishest to delight thyself, think of the virtues of those who live with thee;",
      "source": "Meditations 6.48 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._48",
      "reflection": "Bring to mind someone whose patience, generosity, or courage you admire. Notice one specific thing they do well. Tell them you appreciate it, or practise that quality yourself."
    },
    {
      "id": "marcus-04-24",
      "quote": "Is this one of the unnecessary things?",
      "source": "Meditations 4.24 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._24",
      "reflection": "Look at what is competing for your attention. Which task serves a real need, and which can wait or be dropped? Remove one unnecessary demand to make room for something worthwhile, including rest."
    },
    {
      "id": "marcus-05-11",
      "quote": "About what am I now employing my own soul?",
      "source": "Meditations 5.11 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._11",
      "reflection": "Notice where your attention has gone. Is it helping you understand, connect, or act? Without judging yourself, bring a little attention back to what you want to care for."
    },
    {
      "id": "marcus-11-04",
      "quote": "Have I done something for the general interest? Well then, I have had my reward.",
      "source": "Meditations 11.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xi._4",
      "reflection": "A useful action can matter even when nobody applauds it. Think of one way to help without needing recognition. Keep it small enough to do today."
    },
    {
      "id": "marcus-02-08",
      "quote": "Through not observing what is in the mind of another a man has seldom been seen to be unhappy; but those who do not observe the movements of their own minds must of necessity be unhappy.",
      "source": "Meditations 2.8 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm",
      "reflection": "You cannot read another person's mind. Instead of extending a guess, notice your own feelings and assumptions. If the relationship matters, ask a clear question rather than deciding what silence must mean."
    },
    {
      "id": "marcus-02-07",
      "quote": "Do the things external which fall upon thee distract thee?",
      "source": "Meditations 2.7 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ii._7",
      "reflection": "Distraction can make a day feel busy without making it meaningful. Set aside ten quiet minutes to learn or practise something useful, with one screen or book open."
    },
    {
      "id": "marcus-03-02",
      "quote": "We ought to observe also that even the things which follow after the things which are produced according to nature contain something pleasing and attractive.",
      "source": "Meditations 3.2 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iii._2",
      "reflection": "An imperfect surface need not erase beauty. Notice one ordinary detail you usually overlook: light on a wall, the texture of bread, or a familiar person's smile."
    },
    {
      "id": "marcus-03-04",
      "quote": "Do not waste the remainder of thy life in thoughts about others, when thou dost not refer thy thoughts to some object of common utility.",
      "source": "Meditations 3.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iii._4",
      "reflection": "Guessing what others think can consume energy without bringing understanding. If the issue matters, consider a respectful question. Otherwise, return to a task you can actually influence."
    },
    {
      "id": "marcus-04-02",
      "quote": "Let no act be done without a purpose, nor otherwise than according to the perfect principles of art.",
      "source": "Meditations 4.2 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._2",
      "reflection": "Before beginning the next task, name its purpose in a sentence. A clear purpose can help you decide what deserves effort and what can be simplified."
    },
    {
      "id": "marcus-04-20",
      "quote": "Everything which is in any way beautiful is beautiful in itself, and terminates in itself, not having praise as part of itself.",
      "source": "Meditations 4.20 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._20",
      "reflection": "A worthwhile thing does not become worthless because it goes unnoticed. Think of work you respect even without praise, and give it a little attention today."
    },
    {
      "id": "marcus-04-23",
      "quote": "Everything harmonizes with me, which is harmonious to thee, O Universe.",
      "source": "Meditations 4.23 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._23",
      "reflection": "Some circumstances have already arrived, whether you welcome them or not. Acknowledge what is here, then decide how to respond without assuming that acceptance means approval."
    },
    {
      "id": "marcus-04-35",
      "quote": "Everything is only for a day, both that which remembers and that which is remembered.",
      "source": "Meditations 4.35 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._35",
      "reflection": "A moment of attention is brief, whether it brings praise or criticism. Let neither become your entire identity. Put your next hour toward something you value."
    },
    {
      "id": "marcus-04-36",
      "quote": "Observe constantly that all things take place by change, and accustom thyself to consider that the nature of the universe loves nothing so much as to change the things which are and to make new things like them.",
      "source": "Meditations 4.36 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._36",
      "reflection": "A change can carry the beginnings of something else. Name one possibility in your present situation without demanding that you feel positive about everything."
    },
    {
      "id": "marcus-04-38",
      "quote": "Examine men's ruling principles, even those of the wise, what kind of things they avoid, and what kind they pursue.",
      "source": "Meditations 4.38 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._38",
      "reflection": "When choosing whose advice to follow, look at what they repeatedly pursue and avoid. Admire their judgment carefully rather than relying on status or confidence alone."
    },
    {
      "id": "marcus-04-49",
      "quote": "Be like the promontory against which the waves continually break, but it stands firm and tames the fury of the water around it.",
      "source": "Meditations 4.49 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._49",
      "reflection": "Steadiness can include feeling upset. Pause before responding, let your breathing settle, and choose one boundary or practical action that helps you remain grounded."
    },
    {
      "id": "marcus-04-51",
      "quote": "Always run to the short way; and the short way is the natural: accordingly say and do everything in conformity with the soundest reason.",
      "source": "Meditations 4.51 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#iv._51",
      "reflection": "A complicated response is not always a better one. Look for the most direct honest action available: clarify the request, say what you mean, or finish the next small step."
    },
    {
      "id": "marcus-05-01",
      "quote": "In the morning when thou risest unwillingly, let this thought be present,—I am rising to the work of a human being.",
      "source": "Meditations 5.1 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._1",
      "reflection": "Begin the day with a useful human task, however modest. Care for yourself, contribute at home, or work on something meaningful. Effort can start gently."
    },
    {
      "id": "marcus-05-10",
      "quote": "And all our assent is changeable; for where is the man who never changes?",
      "source": "Meditations 5.10 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._10",
      "reflection": "Changing your mind is part of learning. Identify one belief that deserves another look and ask what evidence would help you judge it more fairly."
    },
    {
      "id": "marcus-05-16",
      "quote": "Such as are thy habitual thoughts, such also will be the character of thy mind; for the soul is dyed by the thoughts.",
      "source": "Meditations 5.16 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._16",
      "reflection": "Repeated thoughts can become familiar habits. Notice one harsh sentence you keep telling yourself and replace it with a more accurate, useful description of the situation."
    },
    {
      "id": "marcus-05-23",
      "quote": "Often think of the rapidity with which things pass by and disappear, both the things which are and the things which are produced.",
      "source": "Meditations 5.23 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._23",
      "reflection": "A difficult moment can feel permanent while you are inside it. Recall a past situation that changed. What would help you care for yourself through this one?"
    },
    {
      "id": "marcus-05-30",
      "quote": "The intelligence of the universe is social.",
      "source": "Meditations 5.30 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._30",
      "reflection": "Your reasoning can serve connection as well as personal advantage. Consider whether a conversation or shared plan would help more than trying to solve everything alone."
    },
    {
      "id": "marcus-05-34",
      "quote": "Thou canst pass thy life in an equable flow of happiness, if thou canst go by the right way, and think and act in the right way.",
      "source": "Meditations 5.34 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#v._34",
      "reflection": "You cannot guarantee happiness by making good choices, but you can give your day direction. Choose one thoughtful action and judge it by the care you bring to it."
    },
    {
      "id": "marcus-06-03",
      "quote": "Let neither the peculiar quality of anything nor its value escape thee.",
      "source": "Meditations 6.3 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._3",
      "reflection": "Before deciding whether something is worth your time, look at what it actually does and costs. Separate its practical value from the excitement surrounding it."
    },
    {
      "id": "marcus-06-04",
      "quote": "All existing things soon change, and they will either be reduced to vapor, if indeed all substance is one, or they will be dispersed.",
      "source": "Meditations 6.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._4",
      "reflection": "Things that seem fixed also change. Notice what you can appreciate now, and consider a sensible way to prepare without trying to predict everything."
    },
    {
      "id": "marcus-06-15",
      "quote": "Some things are hurrying into existence, and others are hurrying out of it; and of that which is coming into existence part is already extinguished.",
      "source": "Meditations 6.15 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._15",
      "reflection": "Beginnings and endings often overlap. You may be learning something new while letting another chapter close. Allow both experiences to be present today."
    },
    {
      "id": "marcus-06-23",
      "quote": "But towards human beings, as they have reason, behave in a social spirit.",
      "source": "Meditations 6.23 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._23",
      "reflection": "Treat the next person you meet as someone with their own reasons, needs, and worries. Ask one sincere question and listen before reaching a conclusion."
    },
    {
      "id": "marcus-06-30",
      "quote": "Take care that thou art not made into a Caesar, that thou art not dyed with this dye; for such things happen.",
      "source": "Meditations 6.30 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._30",
      "reflection": "A role or achievement can quietly change how you treat people. Check one interaction today: did you act with the same fairness you would expect without the title?"
    },
    {
      "id": "marcus-06-36",
      "quote": "All things are little, changeable, perishable.",
      "source": "Meditations 6.36 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._36",
      "reflection": "A possession or status marker can occupy more mental space than it deserves. Step back and ask what will still matter to you when today's excitement fades."
    },
    {
      "id": "marcus-06-38",
      "quote": "Frequently consider the connection of all things in the universe and their relation to one another.",
      "source": "Meditations 6.38 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._38",
      "reflection": "Look beyond the immediate effect of your next choice. Who else is affected, and what does the choice depend on? A little context can improve a decision."
    },
    {
      "id": "marcus-06-53",
      "quote": "Accustom thyself to attend carefully to what is said by another, and as much as it is possible, be in the speaker's mind.",
      "source": "Meditations 6.53 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._53",
      "reflection": "In your next conversation, try to understand before preparing your reply. Summarise what you heard and let the other person correct you if needed."
    },
    {
      "id": "marcus-06-59",
      "quote": "What kind of people are those whom men wish to please, and for what objects, and by what kind of acts?",
      "source": "Meditations 6.59 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vi._59",
      "reflection": "Before chasing approval, consider whose standards you are trying to meet. Are those standards fair, informed, and compatible with the person you want to become?"
    },
    {
      "id": "marcus-07-02",
      "quote": "How can our principles become dead, unless the impressions [thoughts] which correspond to them are extinguished? But it is in thy power continuously to fan these thoughts into a flame.",
      "source": "Meditations 7.2 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._2",
      "reflection": "A useful principle stays alive through practice. Choose one you already believe, such as honesty or patience, and give it a concrete expression today."
    },
    {
      "id": "marcus-07-04",
      "quote": "In discourse thou must attend to what is said, and in every movement thou must observe what is doing.",
      "source": "Meditations 7.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._4",
      "reflection": "Bring your attention to one conversation or action at a time. Notice what is actually being said or done before adding an interpretation of your own."
    },
    {
      "id": "marcus-07-05",
      "quote": "Is my understanding sufficient for this or not?",
      "source": "Meditations 7.5 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._5",
      "reflection": "Check whether you have the knowledge this task needs. If not, asking for help or learning the missing skill can be a sound decision rather than a defeat."
    },
    {
      "id": "marcus-07-07",
      "quote": "Be not ashamed to be helped;",
      "source": "Meditations 7.7 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._7",
      "reflection": "Support is part of human effort. Identify one task that would become manageable with help, and make a clear, respectful request for that help."
    },
    {
      "id": "marcus-07-09",
      "quote": "All things are implicated with one another, and the bond is holy; and there is hardly anything unconnected with any other thing.",
      "source": "Meditations 7.9 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._9",
      "reflection": "You are part of relationships and systems larger than your immediate concern. Name one connection you can strengthen through a small act of care or responsibility."
    },
    {
      "id": "marcus-07-15",
      "quote": "Whatever any one does or says, I must be good; just as if the gold, or the emerald, or the purple, were always saying this.",
      "source": "Meditations 7.15 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._15",
      "reflection": "Other people's conduct can influence you without deciding your response. Choose one value to protect in a difficult interaction, alongside any boundary you need."
    },
    {
      "id": "marcus-07-22",
      "quote": "It is peculiar to man to love even those who do wrong.",
      "source": "Meditations 7.22 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._22",
      "reflection": "Understanding someone's humanity does not require trusting them or accepting harm. Consider whether you can release a little hostility while keeping an appropriate boundary."
    },
    {
      "id": "marcus-07-26",
      "quote": "When a man has done thee any wrong, immediately consider with what opinion about good or evil he has done wrong.",
      "source": "Meditations 7.26 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._26",
      "reflection": "Before responding to an offence, consider what the other person may have believed they were doing. Understanding a motive can inform your response without excusing the behaviour."
    },
    {
      "id": "marcus-07-28",
      "quote": "The rational principle which rules has this nature, that it is content with itself when it does what is just, and so secures tranquillity.",
      "source": "Meditations 7.28 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._28",
      "reflection": "A fair decision may bring more steadiness than a quick victory. Ask what would be just for everyone involved, including yourself, before choosing your next step."
    },
    {
      "id": "marcus-07-30",
      "quote": "Direct thy attention to what is said.",
      "source": "Meditations 7.30 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._30",
      "reflection": "Listen to the words in front of you before filling in the gaps. If a message is unclear, ask for clarification rather than treating your first interpretation as fact."
    },
    {
      "id": "marcus-07-31",
      "quote": "Adorn thyself with simplicity and modesty, and with indifference towards the things which lie between virtue and vice.",
      "source": "Meditations 7.31 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._31",
      "reflection": "You do not need to perform wisdom for an audience. Make one straightforward choice today that expresses modesty, honesty, or care without announcing it."
    },
    {
      "id": "marcus-07-62",
      "quote": "Constantly observe who those are whose approbation thou wishest to have, and what ruling principles they possess.",
      "source": "Meditations 7.62 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._62",
      "reflection": "Notice who has become the imagined audience for your life. Consider whether their judgment deserves the influence you give it, and return to your own considered values."
    },
    {
      "id": "marcus-07-65",
      "quote": "Take care not to feel towards the inhuman as they feel towards men.",
      "source": "Meditations 7.65 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._65",
      "reflection": "A harsh environment can tempt you to respond with the same harshness. Protect yourself, but pause before passing that behaviour on to someone else."
    },
    {
      "id": "marcus-07-67",
      "quote": "Always bear this in mind; and another thing too, that very little indeed is necessary for living a happy life.",
      "source": "Meditations 7.67 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._67",
      "reflection": "When life feels overloaded, distinguish genuine needs from extra expectations. What could you simplify today without neglecting your health, responsibilities, or relationships?"
    },
    {
      "id": "marcus-07-73",
      "quote": "When thou hast done a good act and another has received it, why dost thou still look for a third thing besides these, as fools do, either to have the reputation of having done a good act or to obtain a return?",
      "source": "Meditations 7.73 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#vii._73",
      "reflection": "Receiving help can be useful; offering help can be meaningful too. Look for a manageable contribution you can make without exhausting yourself or demanding gratitude."
    },
    {
      "id": "marcus-08-02",
      "quote": "On the occasion of every act ask thyself, How is this with respect to me?",
      "source": "Meditations 8.2 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._2",
      "reflection": "Before acting, ask what this choice means for your character and responsibilities. A brief pause can reveal whether you are responding thoughtfully or simply reacting."
    },
    {
      "id": "marcus-08-06",
      "quote": "All things are change, yet we need not fear anything new.",
      "source": "Meditations 8.6 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._6",
      "reflection": "Change is ordinary, even when a particular change feels unsettling. Identify the part that is unfamiliar, then choose one thing you can learn or prepare."
    },
    {
      "id": "marcus-08-11",
      "quote": "This thing, what is it in itself, in its own constitution?",
      "source": "Meditations 8.11 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._11",
      "reflection": "Describe the situation plainly before judging it. What happened, what is it made of, and what is its purpose? Clear description can interrupt a spiral of assumptions."
    },
    {
      "id": "marcus-08-14",
      "quote": "Whatever man thou meetest with, immediately say to thyself: What opinions has this man about good and bad?",
      "source": "Meditations 8.14 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._14",
      "reflection": "People approach situations with different ideas of what matters. Ask what the other person is trying to protect or achieve, and check rather than assuming you know."
    },
    {
      "id": "marcus-08-16",
      "quote": "Remember that to change thy opinion and to follow him who corrects thy error is as consistent with freedom as it is to persist in thy error.",
      "source": "Meditations 8.16 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._16",
      "reflection": "Revising a mistaken view can be an act of independence. If someone has shown you better evidence, acknowledge it and adjust the next decision you make."
    },
    {
      "id": "marcus-08-22",
      "quote": "Attend to the matter which is before thee, whether it is an opinion or an act or a word.",
      "source": "Meditations 8.22 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._22",
      "reflection": "Choose the matter actually in front of you. Give it a short period of undivided attention before returning to the other concerns waiting for you."
    },
    {
      "id": "marcus-08-30",
      "quote": "Speak both in the senate and to every man, whoever he may be, appropriately, not with any affectation: use plain discourse.",
      "source": "Meditations 8.30 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._30",
      "reflection": "Plain language can make a difficult conversation easier. Say what happened, what you need, and what you propose without adding a performance or an insult."
    },
    {
      "id": "marcus-08-32",
      "quote": "Nothing will stand in the way of thy acting justly and soberly and considerately.",
      "source": "Meditations 8.32 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._32",
      "reflection": "An obstacle may block one plan without blocking every good action. Identify what remains possible: a fair response, a careful explanation, or a smaller useful task."
    },
    {
      "id": "marcus-08-36",
      "quote": "Do not disturb thyself by thinking of the whole of thy life.",
      "source": "Meditations 8.36 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm",
      "reflection": "You do not have to carry every future challenge at once. Name the next specific concern, then separate today's action from tomorrow's uncertainties."
    },
    {
      "id": "marcus-08-47",
      "quote": "If thou art pained by any external thing, it is not this thing that disturbs thee, but thy own judgment about it.",
      "source": "Meditations 8.47 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._47",
      "reflection": "A painful event is real, and the meaning you give it may still be open to examination. Distinguish the facts from your interpretation before deciding what support or action you need."
    },
    {
      "id": "marcus-08-49",
      "quote": "Say nothing more to thyself than what the first appearances report.",
      "source": "Meditations 8.49 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._49",
      "reflection": "Keep your first description close to the evidence. Write what you directly know, then mark what you are guessing. Let that distinction guide your response."
    },
    {
      "id": "marcus-08-50",
      "quote": "A cucumber is bitter—Throw it away.—There are briers in the road—Turn aside from them.—This is enough.",
      "source": "Meditations 8.50 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._50",
      "reflection": "Some everyday problems need a practical adjustment rather than a long argument. Fix the small thing you can fix, while recognising that serious problems may need deeper attention."
    },
    {
      "id": "marcus-08-59",
      "quote": "Men exist for the sake of one another.",
      "source": "Meditations 8.59 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._59",
      "reflection": "Connection is part of human life. Reach out to someone, share a useful resource, or make one task easier for another person without neglecting your own needs."
    },
    {
      "id": "marcus-08-61",
      "quote": "Enter into every man's ruling faculty; and also let every other man enter into thine.",
      "source": "Meditations 8.61 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#viii._61",
      "reflection": "Invite another perspective without giving up your own judgment. Ask someone how they see the issue, then explain your reasoning openly in return."
    },
    {
      "id": "marcus-09-04",
      "quote": "He who does wrong does wrong against himself.",
      "source": "Meditations 9.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._4",
      "reflection": "A dishonest shortcut may damage the person taking it as well as others. Before choosing the easy advantage, consider what habit this decision would strengthen."
    },
    {
      "id": "marcus-09-05",
      "quote": "He often acts unjustly who does not do a certain thing; not only he who does a certain thing.",
      "source": "Meditations 9.5 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._5",
      "reflection": "Fairness sometimes requires action rather than silence. Consider whether there is a responsibility you have been avoiding and one proportionate step you can take."
    },
    {
      "id": "marcus-09-11",
      "quote": "If thou art able, correct by teaching those who do wrong; but if thou canst not, remember that indulgence is given to thee for this purpose.",
      "source": "Meditations 9.11 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._11",
      "reflection": "If correction is needed, make it useful and respectful. Explain the issue clearly, avoid humiliation, and accept that you cannot force another person to learn."
    },
    {
      "id": "marcus-09-15",
      "quote": "Things stand outside of us, themselves by themselves, neither knowing aught of themselves, nor expressing any judgment.",
      "source": "Meditations 9.15 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._15",
      "reflection": "An event does not arrive with a complete explanation of what it means for your life. Examine the meaning you are adding, while taking any practical consequences seriously."
    },
    {
      "id": "marcus-09-18",
      "quote": "Penetrate inwards into men's leading principles, and thou wilt see what judges thou art afraid of, and what kind of judges they are of themselves.",
      "source": "Meditations 9.18 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._18",
      "reflection": "Before fearing someone's verdict, consider how well informed and fair it is. Useful feedback deserves attention; a careless judgment need not become your identity."
    },
    {
      "id": "marcus-09-19",
      "quote": "All things are changing: and thou thyself art in continuous mutation and in a manner in continuous destruction, and the whole universe too.",
      "source": "Meditations 9.19 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._19",
      "reflection": "You are allowed to develop beyond an old version of yourself. Notice one change in your habits or understanding and decide what you would like to practise next."
    },
    {
      "id": "marcus-09-23",
      "quote": "As thou thyself art a component part of a social system, so let every act of thine be a component part of social life.",
      "source": "Meditations 9.23 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._23",
      "reflection": "Your next action takes place within a shared world. Consider whether it contributes to trust, cooperation, or fairness, even in a small everyday setting."
    },
    {
      "id": "marcus-09-27",
      "quote": "When another blames thee or hates thee, or when men say about thee anything injurious, approach their poor souls, penetrate within, and see what kind of men they are.",
      "source": "Meditations 9.27 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._27",
      "reflection": "Not every opinion needs to be managed. Choose whose feedback is relevant to this situation, and give less energy to judgments you cannot use constructively."
    },
    {
      "id": "marcus-09-34",
      "quote": "What are these men's leading principles, and about what kind of things are they busy, and for what kind of reasons do they love and honor?",
      "source": "Meditations 9.34 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._34",
      "reflection": "When you admire a public image, look for the choices behind it. Ask which values the person appears to follow and whether those are values you want to practise."
    },
    {
      "id": "marcus-09-35",
      "quote": "Loss is nothing else than change.",
      "source": "Meditations 9.35 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._35",
      "reflection": "Change can include real loss, and grief need not be rushed away. Name what matters about what has changed, then choose one gentle way to support yourself today."
    },
    {
      "id": "marcus-09-38",
      "quote": "If a man has done wrong the harm is his own.",
      "source": "Meditations 9.38 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._38",
      "reflection": "Someone else's wrongdoing is their responsibility. Your response is a separate decision: seek support, set a boundary, or address the problem without taking their conduct as your own failure."
    },
    {
      "id": "marcus-09-42",
      "quote": "When thou art offended with any man's shameless conduct, immediately ask thyself, Is it possible, then, that shameless men should not be in the world?",
      "source": "Meditations 9.42 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#ix._42",
      "reflection": "Disappointing behaviour is possible in any human setting. Prepare a reasonable boundary or backup plan instead of requiring everyone to act perfectly before you can proceed."
    },
    {
      "id": "marcus-10-04",
      "quote": "If a man is mistaken, instruct him kindly and show him his error.",
      "source": "Meditations 10.4 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._4",
      "reflection": "If someone is mistaken, begin with kindness and clarity. Offer the information that would help, and leave room for the possibility that you have also missed something."
    },
    {
      "id": "marcus-10-11",
      "quote": "Acquire the contemplative way of seeing how all things change into one another, and constantly attend to it, and exercise thyself about this part [of philosophy].",
      "source": "Meditations 10.11 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._11",
      "reflection": "Look at how the situation has already changed over time. What has developed, faded, or become clearer? Use that perspective to make a less hurried choice."
    },
    {
      "id": "marcus-10-12",
      "quote": "What need is there of suspicious fear, since it is in thy power to inquire what ought to be done?",
      "source": "Meditations 10.12 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._12",
      "reflection": "Uncertainty can invite investigation. Turn one vague fear into a question you can explore, then identify a reliable person, observation, or resource that might help answer it."
    },
    {
      "id": "marcus-10-13",
      "quote": "Inquire of thyself as soon as thou wakest from sleep whether it will make any difference to thee if another does what is just and right.",
      "source": "Meditations 10.13 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._13",
      "reflection": "Another person's choices do not remove your opportunity to act fairly. Consider what your own responsibilities require before deciding how to respond to their behaviour."
    },
    {
      "id": "marcus-10-24",
      "quote": "What is my ruling faculty now to me?",
      "source": "Meditations 10.24 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._24",
      "reflection": "Check the quality of your attention before making a decision. Are you rushed, angry, tired, or reasonably settled? A short pause or some rest may improve your judgment."
    },
    {
      "id": "marcus-10-27",
      "quote": "Constantly consider how all things such as they now are, in time past also were; and consider that they will be the same again.",
      "source": "Meditations 10.27 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._27",
      "reflection": "Your problem may feel isolating, but people have faced related difficulties before. Seek a useful account or a trusted conversation that offers perspective without dismissing your particular experience."
    },
    {
      "id": "marcus-10-32",
      "quote": "For who is he that shall hinder thee from being good and simple?",
      "source": "Meditations 10.32 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._32",
      "reflection": "Being decent does not require permission or an audience. Choose a simple honest action that remains available, even if other parts of the day are outside your control."
    },
    {
      "id": "marcus-10-33",
      "quote": "What is that which as to this material [our life] can be done or said in the way most conformable to reason?",
      "source": "Meditations 10.33 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._33",
      "reflection": "When a situation feels tangled, ask what you can reasonably say or do next. Aim for a response that is clear, proportionate, and consistent with your responsibilities."
    },
    {
      "id": "marcus-10-37",
      "quote": "Accustom thyself as much as possible on the occasion of anything being done by any person to inquire with thyself, For what object is this man doing this?",
      "source": "Meditations 10.37 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#x._37",
      "reflection": "Try to understand what an action is intended to accomplish. Ask a respectful question before assigning a motive, and use what you learn to respond more accurately."
    },
    {
      "id": "marcus-11-08",
      "quote": "A branch cut off from the adjacent branch must of necessity be cut off from the whole tree also.",
      "source": "Meditations 11.8 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xi._8",
      "reflection": "Disagreement does not have to erase every connection. Where it is safe and appropriate, look for one shared concern while remaining clear about the point on which you differ."
    },
    {
      "id": "marcus-11-13",
      "quote": "Suppose any man shall despise me. Let him look to that himself. But I will look to this, that I be not discovered doing or saying anything deserving of contempt.",
      "source": "Meditations 11.13 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xi._13",
      "reflection": "Being disliked can hurt without proving that you have acted badly. Look for valid feedback, then choose the response that fits your values rather than chasing universal approval."
    },
    {
      "id": "marcus-11-21",
      "quote": "He who has not one and always the same object in life, cannot be one and the same all through his life.",
      "source": "Meditations 11.21 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xi._21",
      "reflection": "A steady direction can help organise changing tasks. Write one sentence about what you want your efforts to serve, and use it to choose today's priority."
    },
    {
      "id": "marcus-11-29",
      "quote": "Neither in writing nor in reading wilt thou be able to lay down rules for others before thou shalt have first learned to obey rules thyself.",
      "source": "Meditations 11.29 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xi._29",
      "reflection": "Before advising others, practise the standard you are asking them to meet. Choose one small way to make your own conduct more consistent with your advice."
    },
    {
      "id": "marcus-12-01",
      "quote": "All those things at which thou wishest to arrive by a circuitous road thou canst have now, if thou dost not refuse them to thyself.",
      "source": "Meditations 12.1 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._1",
      "reflection": "Some meaningful progress is available before the perfect circumstances arrive. Identify one part of your goal that depends on a choice you can make today."
    },
    {
      "id": "marcus-12-06",
      "quote": "Practise thyself even in the things which thou despairest of accomplishing.",
      "source": "Meditations 12.6 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._6",
      "reflection": "A skill can feel impossible before it becomes familiar. Choose a version small enough to practise for five minutes, and measure the effort rather than demanding instant mastery."
    },
    {
      "id": "marcus-12-10",
      "quote": "See what things are in themselves, dividing them into matter, form, and purpose.",
      "source": "Meditations 12.10 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._10",
      "reflection": "Examine a confusing situation in parts. What are the facts, what caused it, and what is its purpose? Separate those questions before making a judgment."
    },
    {
      "id": "marcus-12-13",
      "quote": "How ridiculous and what a stranger he is who is surprised at anything which happens in life.",
      "source": "Meditations 12.13 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._13",
      "reflection": "Surprise can add to the difficulty of a setback. Acknowledge that difficult events are possible, then focus on what this particular event asks of you now."
    },
    {
      "id": "marcus-12-16",
      "quote": "When a man has presented the appearance of having done wrong [say], How then do I know if this is a wrongful act?",
      "source": "Meditations 12.16 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._16",
      "reflection": "An appearance of wrongdoing is a reason to look carefully, not proof by itself. Check the evidence and context before making an accusation or a final judgment."
    },
    {
      "id": "marcus-12-20",
      "quote": "First, do nothing inconsiderately, nor without a purpose.",
      "source": "Meditations 12.20 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._20",
      "reflection": "A pause can give your action direction. Before sending the message or making the decision, name what you want to achieve and whether the method is fair."
    },
    {
      "id": "marcus-12-22",
      "quote": "Consider that everything is opinion, and opinion is in thy power.",
      "source": "Meditations 12.22 · Excerpt · George Long translation",
      "sourceUrl": "https://www.gutenberg.org/files/15877/15877-h/15877-h.htm#xii._22",
      "reflection": "Your interpretation may not be the only possible one. Write a second explanation consistent with the facts, and notice whether it changes the response you would choose."
    }
  ]
};
