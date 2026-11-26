// NBF Islamabad Grade 6 Syllabus Index (Computer Science, English, Mathematics)

export const SUBJECTS = [
  {
    id: 'computer',
    name: 'Computer Science',
    urduName: 'کمپیوٹر سائنس',
    subtitle: '6 Units + Glossary & Scratch Lab',
    romanTip: 'Hardware, Software, Scratch Game & Cyber Safety',
    emoji: '💻',
    gradient: 'from-indigo-500 to-blue-600',
    borderBottom: 'border-b-8 border-indigo-800',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    chapters: [
      {
        id: 'cs-1',
        num: 1,
        title: 'ICT Fundamentals',
        urduTitle: 'آئی سی ٹی کے بنیادی اصول',
        summaryEn: 'Learn what ICT is, computer hardware vs software, CPU, memory, storage, and daily ICT devices like POS and projectors.',
        summaryRoman: 'ICT kya hai, Hardware aur Software mein farq, CPU, Memory aur rozmarra ki machines (POS, Printer, Projector) ko samjhein.',
        summaryUrdu: 'آئی سی ٹی کیا ہے، ہارڈویئر اور سافٹ ویئر میں فرق، سی پی یو، میموری اور روزمرہ آلات کی پہچان۔',
        keywords: ['ict', 'hardware', 'software', 'cpu', 'ram', 'rom', 'pos', 'printer', 'projector', 'data', 'information'],
        sampleQuiz: {
          q: 'Which part is called the "brain" of the computer?',
          qUr: 'کمپیوٹر کا دماغ کسے کہا جاتا ہے؟',
          options: ['Monitor', 'CPU (Processor)', 'Printer', 'Keyboard'],
          ans: 1,
          explainRoman: 'CPU (Central Processing Unit) saare faisle aur hisaab karta hai, isliye isay computer ka dimagh kehte hain!',
        },
      },
      {
        id: 'cs-2',
        num: 2,
        title: 'Digital Skills',
        urduTitle: 'ڈیجیٹل مہارتیں',
        summaryEn: 'Understand Operating Systems (Windows, Android, macOS), System vs Application Software, Files/Folders, and Paint/Typing.',
        summaryRoman: 'Operating System (Windows/Android), System aur Application Software ka farq, Files/Folders aur Typing seekhein.',
        summaryUrdu: 'آپریٹنگ سسٹم، سسٹم اور ایپلیکیشن سافٹ ویئر کا فرق، فائلز، فولڈرز اور ٹائپنگ۔',
        keywords: ['operating system', 'windows', 'android', 'linux', 'application', 'system software', 'paint', 'files', 'folders'],
        sampleQuiz: {
          q: 'Which of these is an Operating System?',
          qUr: 'ان میں سے کون سا ایک آپریٹنگ سسٹم ہے؟',
          options: ['Microsoft Windows', 'Mouse', 'Printer', 'USB Flash'],
          ans: 0,
          explainRoman: 'Windows, Android, Linux aur macOS Operating Systems hain jo poore computer ya phone ko chalate hain!',
        },
      },
      {
        id: 'cs-3',
        num: 3,
        title: 'Algorithmic Thinking & Problem Solving',
        urduTitle: 'الگورتھمک سوچ اور مسائل کا حل',
        summaryEn: 'How to break a big problem into small steps (ATPS), analyze it, and solve it step-by-step like a smart programmer.',
        summaryRoman: 'Kisi bhi mushkil kaam ko chhote asaan steps (Algorithm) mein baant kar tarteeb se hal karne ka tareeqa.',
        summaryUrdu: 'کسی بڑے مسئلے کو چھوٹے آسان مرحلوں میں بانٹ کر ترتیب سے حل کرنے کا طریقہ۔',
        keywords: ['algorithm', 'problem solving', 'atps', 'steps', 'sequence', 'flowchart'],
        sampleQuiz: {
          q: 'A step-by-step plan to solve a problem is called an:',
          qUr: 'کسی مسئلے کو حل کرنے کے مرحلہ وار منصوبے کو کیا کہتے ہیں؟',
          options: ['Monitor', 'Algorithm', 'Keyboard', 'Virus'],
          ans: 1,
          explainRoman: 'Step-by-step tarteeb se likhe hue tareeqe ko Algorithm kehte hain (jaise chai banane ke steps!).',
        },
      },
      {
        id: 'cs-4',
        num: 4,
        title: 'Programming (Scratch)',
        urduTitle: 'پروگرامنگ (سکریچ)',
        summaryEn: 'Create animations and games in Scratch using Sprites, Stage, X/Y coordinates, Loops (Repeat/Forever), and Variables.',
        summaryRoman: 'Scratch mein rangin blocks jod kar Sprite ko chalana, X/Y coordinates, Repeat Loops aur chhoti games banana.',
        summaryUrdu: 'سکریچ میں رنگین بلاکس جوڑ کر اسپرائٹ کو حرکت دینا، لوپس اور آسان گیمز بنانا۔',
        keywords: ['scratch', 'programming', 'sprite', 'stage', 'loop', 'repeat', 'forever', 'variable', 'green flag', 'coding'],
        sampleQuiz: {
          q: 'In Scratch, the character that moves on the Stage is called a:',
          qUr: 'سکریچ میں اسٹیج پر حرکت کرنے والے کردار کو کیا کہتے ہیں؟',
          options: ['Sprite', 'Printer', 'Folder', 'Cable'],
          ans: 0,
          explainRoman: 'Scratch mein billi ya kisi bhi character ko Sprite kehte hain jo Stage par chalta phirta hai!',
        },
      },
      {
        id: 'cs-5',
        num: 5,
        title: 'Digital Citizenship',
        urduTitle: 'ڈیجیٹل شہریت',
        summaryEn: 'Learn ICT Ethics, avoiding Plagiarism and Piracy, Cyber Safety, protecting privacy, and Computer Lab rules.',
        summaryRoman: 'Internet aur Computer use karne ke achhe adaab (Ethics), chori/nakal (Plagiarism) se bachna aur online hifazat.',
        summaryUrdu: 'انٹرنیٹ کے اچھے آداب، نقل (پلیجیرزم) سے بچاؤ، سائبر سیفٹی اور کمپیوٹر لیب کے اصول۔',
        keywords: ['ethics', 'plagiarism', 'piracy', 'cyber', 'safety', 'copyright', 'privacy', 'citizenship'],
        sampleQuiz: {
          q: 'Copying someone else’s work without permission or credit is called:',
          qUr: 'کسی دوسرے کا کام اجازت کے بغیر اپنا بنا کر پیش کرنا کیا کہلاتا ہے؟',
          options: ['Debugging', 'Plagiarism', 'Typing', 'Saving'],
          ans: 1,
          explainRoman: 'Kisi ki tehreer ya kaam chura kar apna naam likhna Plagiarism (adabi chori) kehlata hai—yeh ghalat baat hai!',
        },
      },
      {
        id: 'cs-6',
        num: 6,
        title: 'Entrepreneurship in Digital Age',
        urduTitle: 'ڈیجیٹل دور میں کاروبار',
        summaryEn: 'What is Entrepreneurship, how people build online startups/businesses using technology, and the steps of starting a business.',
        summaryRoman: 'Naye ideas se apna karobar shuru karna (Entrepreneurship), aur internet/computer se online business chalana.',
        summaryUrdu: 'نئے آئیڈیاز سے اپنا کاروبار شروع کرنا اور انٹرنیٹ کے ذریعے آن لائن کاروبار چلانا۔',
        keywords: ['entrepreneur', 'business', 'startup', 'digital', 'e-commerce', 'innovation'],
        sampleQuiz: {
          q: 'A person who starts a new business with a fresh idea is called an:',
          qUr: 'نئے خیال کے ساتھ نیا کاروبار شروع کرنے والے شخص کو کیا کہتے ہیں؟',
          options: ['Entrepreneur', 'Technician', 'Printer', 'Driver'],
          ans: 0,
          explainRoman: 'Jo shakhs naye idea aur himmat se apna karobar shuru kare usay Entrepreneur kehte hain!',
        },
      },
    ],
  },
  {
    id: 'english',
    name: 'English',
    urduName: 'انگریزی',
    subtitle: '8 Units + Urdu Meanings & Grammar',
    romanTip: 'Chapters, Difficult Word Meanings, Tenses & Applications',
    emoji: '📘',
    gradient: 'from-emerald-500 to-teal-600',
    borderBottom: 'border-b-8 border-emerald-800',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    chapters: [
      { id: 'en-1', num: 1, title: 'Hazrat Muhammad (ﷺ) & Humanity', urduTitle: 'حضرت محمد ﷺ اور انسانیت کی خدمت', summaryEn: 'Lessons on kindness, honesty, forgiveness, and great humanitarians like Abdul Sattar Edhi.', summaryRoman: 'Pyaare Nabi ﷺ ki meharbani, sachai aur insaniyat ki khidmat (jaise Abdul Sattar Edhi) ke sabaq.', summaryUrdu: 'رحم دلی، سچائی اور انسانیت کی خدمت کے اسباق۔', keywords: ['kindness', 'edhi', 'humanity', 'honesty', 'mercy'], sampleQuiz: { q: 'Which quality makes a person loved by everyone?', qUr: 'کون سی خوبی انسان کو سب کا پیارا بناتی ہے؟', options: ['Anger', 'Kindness & Honesty', 'Laziness', 'Greed'], ans: 1, explainRoman: 'Kindness (narmi) aur Honesty (sachai) insaan ko sab ka pyaara banati hai.' } },
      { id: 'en-2', num: 2, title: 'Stories of All Time', urduTitle: 'ہر دور کی کہانیاں', summaryEn: 'Interesting moral stories that teach wisdom, hard work, and good manners.', summaryRoman: 'Dilchasp kahaniyan jin se aql, mehnat aur achhe akhlaq seekhne ko milte hain.', summaryUrdu: 'دلچسپ اخلاقی کہانیاں جو محنت اور اچھے اخلاق سکھاتی ہیں۔', keywords: ['story', 'moral', 'wisdom', 'vocabulary'], sampleQuiz: { q: 'What do moral stories teach us?', qUr: 'اخلاقی کہانیاں ہمیں کیا سکھاتی ہیں؟', options: ['Good values & lessons', 'Only numbers', 'Coding only', 'Nothing'], ans: 0, explainRoman: 'Moral stories humein achhe akhlaq aur zindagi ke zaroori sabaq sikhate hain.' } },
      { id: 'en-3', num: 3, title: 'Health and Safety', urduTitle: 'صحت اور حفاظت', summaryEn: 'Cleanliness, healthy food, exercise, and road/home safety rules.', summaryRoman: 'Safai, sehatmand khana, warzish aur ghar/sarak par hifazat ke usool.', summaryUrdu: 'صفائی، صحت بخش غذا، ورزش اور حفاظت کے اصول۔', keywords: ['health', 'safety', 'cleanliness', 'hygiene', 'traffic'], sampleQuiz: { q: 'Which habit keeps us healthy and strong?', qUr: 'کون سی عادت ہمیں صحت مند رکھتی ہے؟', options: ['Junk food daily', 'Cleanliness & Exercise', 'Sleeping all day', 'Not washing hands'], ans: 1, explainRoman: 'Safai (cleanliness) aur rozana warzish (exercise) humein sehatmand rakhti hai.' } },
      { id: 'en-4', num: 4, title: 'Sports and Games', urduTitle: 'کھیل اور جسمانی سرگرمیاں', summaryEn: 'Importance of teamwork, sportsmanship, cricket, hockey, and staying active.', summaryRoman: 'Khelon ke faide, team-work, aur haar-jeet mein achha rawaiya (sportsmanship).', summaryUrdu: 'کھیلوں کے فائدے، ٹیم ورک اور اسپورٹس مین شپ۔', keywords: ['sports', 'games', 'teamwork', 'hockey', 'cricket'], sampleQuiz: { q: 'Playing team sports teaches us:', qUr: 'ٹیم کے کھیل ہمیں کیا سکھاتے ہیں؟', options: ['Teamwork & Discipline', 'Fighting', 'Cheating', 'Being alone'], ans: 0, explainRoman: 'Team games humein mil jul kar kaam karna (teamwork) aur discipline sikhate hain.' } },
      { id: 'en-5', num: 5, title: 'Pride of Pakistan', urduTitle: 'پاکستان کا فخر', summaryEn: 'Pakistani heroes, culture, mountains, and people who made Pakistan proud.', summaryRoman: 'Pakistan ke azeem heroes, khoobsurat jaghein aur hamare mulk ka fakhr.', summaryUrdu: 'پاکستان کے عظیم ہیروز اور قابلِ فخر شخصیات۔', keywords: ['pakistan', 'heroes', 'culture', 'pride'], sampleQuiz: { q: 'Which is the national game of Pakistan?', qUr: 'پاکستان کا قومی کھیل کون سا ہے؟', options: ['Tennis', 'Field Hockey', 'Baseball', 'Golf'], ans: 1, explainRoman: 'Field Hockey Pakistan ka qaumi khel (national game) hai!' } },
      { id: 'en-6', num: 6, title: 'Professions & Dignity of Labour', urduTitle: 'پیشه اور محنت کی عظمت', summaryEn: 'Respecting every honest job—farmers, doctors, carpenters, teachers, and workers.', summaryRoman: 'Har halal aur mehnat wale peshe (kisaan, doctor, ustad, mazdoor) ki izzat karna.', summaryUrdu: 'ہر حلال پیشے اور محنت کش کی عزت کرنا۔', keywords: ['profession', 'labour', 'respect', 'dignity', 'farmer'], sampleQuiz: { q: '"Dignity of labour" means:', qUr: '"محنت کی عظمت" کا کیا مطلب ہے؟', options: ['Respecting all honest work', 'Hating hard work', 'Sleeping early', 'Playing games'], ans: 0, explainRoman: 'Dignity of labour ka matlab hai har halal mehnat aur kaam ki izzat karna.' } },
      { id: 'en-7', num: 7, title: 'Self, People and Places', urduTitle: 'ذات، لوگ اور مقامات', summaryEn: 'Knowing yourself, respecting neighbours, and exploring beautiful places.', summaryRoman: 'Apni pehchan, rishtedaron/parosiyon ka khayal aur nayi jaghon ke baare mein padhna.', summaryUrdu: 'اپنی پہچان، لوگوں سے اچھا برتاؤ اور مختلف مقامات کی سیر۔', keywords: ['people', 'places', 'community', 'travelling'], sampleQuiz: { q: 'How should we treat our neighbours?', qUr: 'ہمیں اپنے ہمسایوں کے ساتھ کیسا سلوک کرنا چاہیے؟', options: ['Ignore them', 'With respect & kindness', 'Shout at them', 'Never talk'], ans: 1, explainRoman: 'Humein hamesha apne parosiyon se izzat aur meharbani se pesh aana chahiye.' } },
      { id: 'en-8', num: 8, title: 'Science & Technology + Grammar', urduTitle: 'سائنس، ٹیکنالوجی اور گرامر', summaryEn: 'Modern inventions, Nouns, Verbs, Adjectives, Tenses, and easy Applications/Essays.', summaryRoman: 'Nayi ijaadat, aur English Grammar (Noun, Verb, Tense, Application) ko khel mein samajhna.', summaryUrdu: 'جدید ایجادات اور انگریزی گرامر (اسم، فعل، زمانے اور درخواستیں)۔', keywords: ['science', 'technology', 'noun', 'verb', 'tense', 'grammar', 'application', 'essay'], sampleQuiz: { q: 'Which word is a Verb (action word)?', qUr: 'ان میں سے کون سا لفظ Verb (کام والا لفظ) ہے؟', options: ['Table', 'Run', 'Blue', 'Islamabad'], ans: 1, explainRoman: '"Run" (daurna) ek kaam/harkat hai, isliye yeh Verb hai!' } },
    ],
  },
  {
    id: 'math',
    name: 'Mathematics',
    urduName: 'ریاضی',
    subtitle: '10 Chapters + Visual Step Labs',
    romanTip: 'HCF/LCM, BODMAS, Ratio, Sets, Algebra & Geometry',
    emoji: '🔢',
    gradient: 'from-amber-500 to-orange-600',
    borderBottom: 'border-b-8 border-orange-800',
    badgeBg: 'bg-amber-100 text-amber-900',
    chapters: [
      { id: 'ma-1', num: 1, title: 'Factors and Multiples', urduTitle: 'اجزائے ضربی اور اضعاف', summaryEn: 'Prime & composite numbers, divisibility rules, HCF, and LCM step-by-step.', summaryRoman: 'Prime numbers, HCF (Sabse bada mushtarak juz) aur LCM nikalne ke asaan tareeqe.', summaryUrdu: 'مفرد اور مرکب اعداد، عادِ اعظم (HCF) اور ذواضعافِ اقل (LCM)۔', keywords: ['hcf', 'lcm', 'factor', 'multiple', 'prime', 'divisible'], sampleQuiz: { q: 'What is the smallest Prime Number?', qUr: 'سب سے چھوٹا مفرد عدد (Prime Number) کون سا ہے؟', options: ['1', '2', '3', '4'], ans: 1, explainRoman: '2 sab se chhota Prime number hai (aur yeh akela even prime number bhi hai!).' } },
      { id: 'ma-2', num: 2, title: 'Integers & BODMAS', urduTitle: 'صحیح اعداد اور ترتیبِ عمل', summaryEn: 'Positive & negative numbers on a Number Line, ordering integers, and BODMAS rule.', summaryRoman: 'Plus (+) aur Minus (-) numbers ko Number Line par samajhna aur BODMAS se hisaab karna.', summaryUrdu: 'مثبت اور منفی اعداد اور BODMAS کے اصول سے سوالات حل کرنا۔', keywords: ['integer', 'negative', 'positive', 'number line', 'bodmas'], sampleQuiz: { q: 'In BODMAS, what does "M" stand for?', qUr: 'BODMAS میں "M" کا کیا مطلب ہے؟', options: ['Minus', 'Multiplication', 'Meters', 'Mixed'], ans: 1, explainRoman: 'BODMAS = Brackets, Of/Orders, Division, Multiplication, Addition, Subtraction!' } },
      { id: 'ma-3', num: 3, title: 'Ratio, Rate and Percentage', urduTitle: 'نسبت، شرح اور فیصد', summaryEn: 'Comparing quantities using Ratios (a:b), Rates, and converting Fractions to Percentages (%).', summaryRoman: 'Ratio (nisbat), Rate aur Percentage (%) nikalne ke rozmarra wale sawal.', summaryUrdu: 'نسبت، شرح اور فیصد (%) نکالنے کے آسان طریقے۔', keywords: ['ratio', 'rate', 'percentage', 'percent', 'fraction'], sampleQuiz: { q: 'What is 50% as a simple fraction?', qUr: '50% کو سادہ کسر میں کیسے لکھیں گے؟', options: ['1/4', '1/2', '3/4', '1/5'], ans: 1, explainRoman: '50% ka matlab 50/100 = 1/2 (aadha) hota hai!' } },
      { id: 'ma-4', num: 4, title: 'Sets', urduTitle: 'سیٹ', summaryEn: 'Well-defined collections, tabular & descriptive forms, empty, finite, infinite, and subsets.', summaryRoman: 'Sets kya hote hain, Curly brackets { }, Khali set (Empty) aur Subsets ki pehchan.', summaryUrdu: 'سیٹ کی تعریف، خالی سیٹ، محدود اور لامحدود سیٹ۔', keywords: ['set', 'empty', 'finite', 'infinite', 'subset', 'tabular'], sampleQuiz: { q: 'A set with NO elements inside it is called:', qUr: 'ایسا سیٹ جس کے اندر کوئی رکن نہ ہو، کیا کہلاتا ہے؟', options: ['Infinite Set', 'Empty / Null Set', 'Big Set', 'Equal Set'], ans: 1, explainRoman: 'Khali set { } ya ∅ ko Empty Set ya Null Set kehte hain!' } },
      { id: 'ma-5', num: 5, title: 'Introduction to Algebra', urduTitle: 'الجبرا کا تعارف', summaryEn: 'Variables (x, y), constants, coefficients, and adding/subtracting algebraic expressions.', summaryRoman: 'Algebra mein x, y kya hote hain, Constants aur Like Terms ko jama/tafreeq karna.', summaryUrdu: 'متغیرات (x, y)، مستقل مقداریں اور الجبری جملوں کی جمع و تفریق۔', keywords: ['algebra', 'variable', 'constant', 'coefficient', 'expression'], sampleQuiz: { q: 'In 5x + 3, which letter is the Variable?', qUr: '5x + 3 میں Variable (متغیر) کون سا ہے؟', options: ['5', '3', 'x', '+'], ans: 2, explainRoman: 'x ek Variable hai kyunki iski qeemat badal sakti hai, jabke 3 ek Constant hai.' } },
      { id: 'ma-6', num: 6, title: 'Linear Equations', urduTitle: 'یک درجی مساواتیں', summaryEn: 'Solving simple equations like x + 4 = 10 like a balance scale!', summaryRoman: 'Equations (jaise x + 4 = 10) ko tarazu ki tarah balance karke x ki qeemat nikalna.', summaryUrdu: 'سادہ مساواتوں کو ترازو کی طرح متوازن کر کے حل کرنا۔', keywords: ['equation', 'linear', 'solve', 'balance'], sampleQuiz: { q: 'If x + 5 = 12, then x = ?', qUr: 'اگر x + 5 = 12 ہو تو x کس کے برابر ہوگا؟', options: ['5', '7', '17', '6'], ans: 1, explainRoman: '12 mein se 5 minus karein toh 7 aata hai (7 + 5 = 12)!' } },
      { id: 'ma-7', num: 7, title: 'Geometry', urduTitle: 'جیومیٹری', summaryEn: 'Acute, Right, Obtuse angles, parallel lines, triangles, and lines of symmetry.', summaryRoman: 'Angles (90° Right, <90° Acute, >90° Obtuse), Parallel lines aur Symmetry.', summaryUrdu: 'زاویوں کی اقسام، متوازی خطوط اور مثلث کی پہچان۔', keywords: ['geometry', 'angle', 'acute', 'right', 'obtuse', 'symmetry', 'parallel'], sampleQuiz: { q: 'An angle that measures exactly 90° is called a:', qUr: 'بالکل 90 ڈگری کے زاویے کو کیا کہتے ہیں؟', options: ['Acute Angle', 'Right Angle', 'Obtuse Angle', 'Straight Angle'], ans: 1, explainRoman: '90° ke bilkul seedhe L-shape angle ko Right Angle kehte hain!' } },
      { id: 'ma-8', num: 8, title: 'Practical Geometry', urduTitle: 'عملی جیومیٹری', summaryEn: 'Using ruler, compass, and protractor to draw line bisectors and triangles.', summaryRoman: 'Compass (parkar), Scale aur D (protractor) se lines aur triangles banana.', summaryUrdu: 'پرکار، اسکیل اور ڈی کی مدد سے اشکال اور زاویے بنانا۔', keywords: ['compass', 'protractor', 'bisector', 'triangle', 'construct'], sampleQuiz: { q: 'Which tool is used to measure an angle in degrees?', qUr: 'زاویے کو ڈگری میں ناپنے کے لیے کون سا آلہ استعمال ہوتا ہے؟', options: ['Eraser', 'Protractor (D)', 'Compass', 'Stapler'], ans: 1, explainRoman: 'Protractor (jisay bachay D kehte hain) se angle ke degrees naape jate hain!' } },
      { id: 'ma-9', num: 9, title: 'Mensuration (Area & Volume)', urduTitle: 'پیمائش (رقبہ اور حجم)', summaryEn: 'Perimeter & Area of squares/rectangles/triangles, plus Volume of cubes & cuboids.', summaryRoman: 'Perimeter (kinaron ka ghera), Area (andar ki jagah) aur Volume nikalne ke formulas.', summaryUrdu: 'مربع اور مستطیل کا احاطہ، رقبہ اور مکعب کا حجم۔', keywords: ['area', 'perimeter', 'volume', 'square', 'rectangle', 'cube'], sampleQuiz: { q: 'What is the Area of a rectangle with length 5 cm and width 3 cm?', qUr: '5 سینٹی میٹر لمبی اور 3 سینٹی میٹر چوڑی مستطیل کا رقبہ کیا ہوگا؟', options: ['8 cm²', '15 cm²', '16 cm²', '2 cm²'], ans: 1, explainRoman: 'Area of Rectangle = Length × Width = 5 × 3 = 15 cm²!' } },
      { id: 'ma-10', num: 10, title: 'Data Handling & Probability', urduTitle: 'ڈیٹا ہینڈلنگ اور امکان', summaryEn: 'Reading Bar Graphs & Pie Charts, finding Mean, Median, Mode, and simple Probability.', summaryRoman: 'Bar Graph padhna, Mean (Ausat), Median, Mode aur Probability (imkan) nikalna.', summaryUrdu: 'بار گراف، پائی چارٹ، اوسط (Mean) اور امکان (Probability)۔', keywords: ['data', 'graph', 'bar', 'pie', 'mean', 'median', 'mode', 'probability'], sampleQuiz: { q: 'What is the Mean (average) of 2, 4, and 6?', qUr: '2، 4 اور 6 کا اوسط (Mean) کیا ہوگا؟', options: ['3', '4', '6', '12'], ans: 1, explainRoman: 'Teeno ko jama karein (2+4+6 = 12) aur 3 se divide karein: 12 ÷ 3 = 4!' } },
    ],
  },
];

export function searchSyllabus(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  const hits = [];
  for (const subj of SUBJECTS) {
    for (const ch of subj.chapters) {
      const hay = `${ch.title} ${ch.urduTitle} ${ch.summaryEn} ${ch.summaryRoman} ${ch.keywords.join(' ')}`.toLowerCase();
      if (hay.includes(q) || q.split(/\s+/).some((w) => w.length > 2 && hay.includes(w))) {
        hits.push({ subject: subj, chapter: ch });
      }
    }
  }
  return hits;
}