// NBF Federal Board Islamabad — Computer Science Grade 6 (All 6 Units + Glossary & Abbreviations)

export const ABBREVIATIONS_CARDS = [
  { short: 'ICT', full: 'Information and Communication Technology', urdu: 'معلومات اور مواصلات کی ٹیکنالوجی', tip: 'Computer, mobile, internet sab ICT mein aate hain!' },
  { short: 'CPU', full: 'Central Processing Unit', urdu: 'سینٹرل پروسیسنگ یونٹ (کمپیوٹر کا دماغ)', tip: 'Saara hisaab aur faisle CPU karta hai.' },
  { short: 'RAM', full: 'Random Access Memory', urdu: 'عارضی میموری (بجلی جانے پر مٹ جاتی ہے)', tip: 'Chalte waqt ka data RAM mein rehta hai (Volatile).' },
  { short: 'ROM', full: 'Read Only Memory', urdu: 'مستقل میموری (صرف پڑھنے کے لیے)', tip: 'Computer start karne ki zaroori instructions ROM mein hoti hain.' },
  { short: 'OS', full: 'Operating System', urdu: 'آپریٹنگ سسٹم (کمپیوٹر چلانے والا مین سافٹ ویئر)', tip: 'Jaise Windows, Android, macOS, Linux.' },
  { short: 'POS', full: 'Point of Sale', urdu: 'پوائنٹ آف سیل (دکان پر بل بنانے والی مشین)', tip: 'Supermarket mein barcode scan karke bill nikalne wali machine.' },
  { short: 'GUI', full: 'Graphical User Interface', urdu: 'تصویری انٹرفیس (آئیکنز اور بٹن والا)', tip: 'Mouse se icons click karke chalane wala design.' },
  { short: 'ATPS', full: 'Algorithmic Thinking and Problem Solving', urdu: 'مرحلہ وار سوچ اور مسائل کا حل', tip: 'Unit 3 ka main topic: masle ko steps mein tod kar hal karna.' },
  { short: 'URL', full: 'Uniform Resource Locator', urdu: 'ویب سائٹ کا پتہ (Address)', tip: 'Jaise www.google.com ek URL hai.' },
  { short: 'USB', full: 'Universal Serial Bus', urdu: 'ڈیٹا جوڑنے والی کیبل یا فلیش ڈرائیو', tip: 'Keyboard, mouse ya USB flash lagane ka port.' },
  { short: 'ALU', full: 'Arithmetic and Logic Unit', urdu: 'حساب کتاب اور منطق کا یونٹ (CPU کا حصہ)', tip: 'Jama (+), tafreeq (-) aur muqabla (<, >) ALU karta hai.' },
  { short: 'CU', full: 'Control Unit', urdu: 'کنٹرول یونٹ (CPU کا مینیجر)', tip: 'Computer ke sab hisson ko orders deta hai.' },
];

export const COMPUTER_UNITS = {
  'cs-1': {
    topics: [
      {
        title: '1.1 What is ICT? (Data vs Information)',
        easyEn: 'ICT stands for Information and Communication Technology. Data is raw facts (like marks 45, 78), while Information is organized, meaningful data (like a Report Card).',
        romanUr: 'ICT matlab woh technology jis se hum information banate aur bhejte hain. "Data" kachhe numbers hote hain (jaise 45, 78), aur jab unhein tarteeb de kar Report Card bana dein toh woh "Information" ban jati hai!',
        urdu: 'آئی سی ٹی کا مطلب معلومات اور رابطے کی ٹیکنالوجی ہے۔ خام حقائق کو ڈیٹا کہتے ہیں اور ترتیب دیے ہوئے بامعنی ڈیٹا کو انفارمیشن کہتے ہیں۔',
      },
      {
        title: '1.2 Daily ICT Devices (Page 5)',
        easyEn: 'Common ICT devices include PC Desktop, Notebook (Laptop), Projector & Screen, Printer, Copier Machine, and POS (Point of Sale) System used in shops.',
        romanUr: 'Kitab ke Page 5 par di gayi machines: Desktop PC, Laptop (Notebook), Class mein chalne wala Projector, Printer, Photocopy Machine, aur dukaan par bill banane wala POS System.',
        urdu: 'روزمرہ آئی سی ٹی آلات میں ڈیسک ٹاپ، لیپ ٹاپ، پروجیکٹر، پرنٹر، فوٹو کاپی مشین اور دکان کا پی او ایس سسٹم شامل ہیں۔',
      },
      {
        title: '1.3 Hardware vs Software',
        easyEn: 'Hardware means the physical parts you can touch (Monitor, Mouse, CPU, Printer). Software means programs/instructions you cannot touch (Windows, Scratch, MS Paint).',
        romanUr: 'Hardware woh hisse hain jinhein haath se chhoo sakte hain (Keyboard, Mouse, Monitor). Software woh programs hain jo screen ke andar chalte hain (Windows, Games, Paint).',
        urdu: 'ہارڈویئر کمپیوٹر کے وہ حصے ہیں جنہیں ہم چھو سکتے ہیں، جبکہ سافٹ ویئر پروگرامز ہیں جنہیں چھوا نہیں جا سکتا۔',
      },
      {
        title: '1.4 Inside CPU & Memory (RAM vs ROM)',
        easyEn: 'The CPU (Processor) is the brain of the computer with ALU (math) and CU (manager). RAM is temporary working memory; ROM is permanent startup memory. Hard Disk/SSD/USB are Storage devices.',
        romanUr: 'CPU computer ka dimagh hai: ALU hisaab karta hai aur CU sab ko control karta hai. RAM aarzi (temporary) memory hai—light jane par khali ho jati hai. ROM pakki memory hai.',
        urdu: 'سی پی یو کمپیوٹر کا دماغ ہے۔ ریم (RAM) عارضی میموری ہے جبکہ روم (ROM) مستقل میموری ہے۔',
      },
    ],
    qa: [
      { q: 'Define ICT.', aEn: 'ICT (Information and Communication Technology) is the technology used to create, store, and share information using computers, phones, and the internet.', aRoman: 'ICT aisi technology hai jis se hum computer aur internet ke zariye maloomat banate, save karte aur share karte hain.' },
      { q: 'What is the difference between Hardware and Software?', aEn: 'Hardware are physical parts we can touch (e.g., Mouse, Monitor). Software are programs that tell hardware what to do (e.g., Windows, MS Word).', aRoman: 'Hardware ko hum haath laga sakte hain (Mouse), jabke Software programs hote hain jo screen ke andar kaam karte hain (Windows).' },
      { q: 'Write the difference between Data and Information.', aEn: 'Data is raw, unorganized facts (like 85, 90). Information is processed, meaningful data (like Jawad scored 85% in Math).', aRoman: 'Data bina tarteeb ke lafz ya number hote hain. Information woh data hai jis ka saaf matlab samajh aaye.' },
      { q: 'What are the two main parts of a CPU?', aEn: '1) ALU (Arithmetic and Logic Unit) for calculations, and 2) CU (Control Unit) to direct all computer parts.', aRoman: 'CPU ke 2 bade hisse hain: ALU (hisaab kitab ke liye) aur CU (sab parts ko control karne ke liye).' },
    ],
    quizzes: [
      { q: 'Which device is used at supermarket counters to scan items and print bills?', qUr: 'سپر مارکیٹ میں بل بنانے کے لیے کون سا سسٹم استعمال ہوتا ہے؟', options: ['Projector', 'POS System', 'Copier Machine', 'Microphone'], ans: 1, explain: 'POS (Point of Sale) System dukaan par barcode scan karke bill banata hai!' },
      { q: 'Which of the following is HARDWARE?', qUr: 'ان میں سے کون سا ہارڈویئر ہے؟', options: ['MS Paint', 'Windows 11', 'Keyboard', 'Scratch'], ans: 2, explain: 'Keyboard ko hum haath se chhoo sakte hain, isliye yeh Hardware hai.' },
      { q: 'RAM is a ________ memory.', qUr: 'ریم (RAM) کس قسم کی میموری ہے؟', options: ['Temporary (Volatile)', 'Permanent', 'Paper', 'Printing'], ans: 0, explain: 'RAM aarzi memory hoti hai—computer band hote hi iska data mit jata hai.' },
      { q: 'Which part of CPU performs addition, subtraction, and comparisons?', qUr: 'سی پی یو کا کون سا حصہ جمع، تفریق اور موازنہ کرتا ہے؟', options: ['CU', 'ROM', 'ALU', 'USB'], ans: 2, explain: 'ALU = Arithmetic and Logic Unit saara math aur logic karta hai!' },
      { q: 'Raw, unorganized facts and figures are called:', qUr: 'خام اور غیر ترتیب شدہ حقائق کو کیا کہتے ہیں؟', options: ['Information', 'Data', 'Output', 'Software'], ans: 1, explain: 'Bina tarteeb ke kachhe facts ko Data kehte hain.' },
      { q: 'Which device shows the computer screen big on a wall for the whole class?', qUr: 'پوری کلاس کو دیوار پر بڑی اسکرین دکھانے کے لیے کیا استعمال ہوتا ہے؟', options: ['Scanner', 'Projector', 'Mouse', 'Printer'], ans: 1, explain: 'Projector screen par tasveer ko bada karke dikhata hai.' },
    ],
  },

  'cs-2': {
    topics: [
      {
        title: '2.1 System Software vs Application Software',
        easyEn: 'System Software controls the computer hardware (Operating Systems, Device Drivers, Utilities). Application Software helps the user do specific tasks (Word Processors, Paint, Games, Web Browsers).',
        romanUr: 'Page 22 ka circle diagram yaad rakhein: Sab se andar Hardware, uske upar System Software (Windows/Drivers), uske upar Application Software (Games, Paint, Word), aur sab se bahar User (hum)!',
        urdu: 'سسٹم سافٹ ویئر کمپیوٹر کو چلاتا ہے (جیسے ونڈوز)، جبکہ ایپلیکیشن سافٹ ویئر ہمارے خاص کام کرتا ہے (جیسے پینٹ، گیمز، ایم ایس ورڈ)۔',
      },
      {
        title: '2.2 Operating System (OS) Examples',
        easyEn: 'An Operating System manages files, memory, hardware, and runs apps. Examples: Microsoft Windows, macOS, Linux, Android, iOS, and ChromeOS.',
        romanUr: 'Operating System poore computer/mobile ka captain hota hai. Desktop par Windows, macOS, Linux chalta hai, aur mobile par Android ya iPhone ka iOS.',
        urdu: 'آپریٹنگ سسٹم پورے کمپیوٹر کو کنٹرول کرتا ہے، جیسے ونڈوز، اینڈرائیڈ، لینکس اور میک او ایس۔',
      },
      {
        title: '2.3 Files, Folders & Image Tools',
        easyEn: 'A File stores data (photo, text, song). A Folder holds many files neatly. Tools like MS Paint, Paint 3D, and Tux Paint are used for drawing and editing pictures.',
        romanUr: 'File ek kaghaz ya tasveer ki tarah hai, aur Folder ek basta (bag) hai jis mein hum bahut si files sambhal kar rakhte hain. Paint aur Tux Paint tasveerein banane ke liye hain.',
        urdu: 'فائل میں ہمارا کام محفوظ ہوتا ہے اور فولڈر میں بہت سی فائلیں ترتیب سے رکھی جاتی ہیں۔',
      },
      {
        title: '2.4 Safe Browsing & Typing Skills',
        easyEn: 'Use Home Row keys (ASDF and JKL;) to type fast without looking. Always use safe educational websites with elders’ permission.',
        romanUr: 'Keyboard ki beech wali line (ASDF aur JKL;) par ungliyan rakh kar typing karne se speed tez hoti hai!',
        urdu: 'کی بورڈ کی ہوم رو (ASDF / JKL;) سے ٹائپنگ تیز اور آسان ہو جاتی ہے۔',
      },
    ],
    qa: [
      { q: 'What is an Operating System? Give 3 examples.', aEn: 'An Operating System is System Software that manages computer hardware and runs applications. Examples: Windows, Android, Linux.', aRoman: 'Operating System woh main software hai jo hardware aur apps ko chalata hai. Misal: Windows, Android, Linux.' },
      { q: 'Differentiate between System Software and Application Software.', aEn: 'System Software runs the computer itself (e.g., Windows, Device Drivers). Application Software helps the user perform tasks (e.g., Paint 3D, Games).', aRoman: 'System Software computer ko zinda rakhta hai (Windows), aur Application Software humare kaam karta hai (Paint, Word).' },
      { q: 'What is a Folder?', aEn: 'A Folder is a digital container used to organize and store multiple files and sub-folders neatly.', aRoman: 'Folder ek digital dabba ya file-cover hai jis mein hum apni files tarteeb se rakhte hain.' },
    ],
    quizzes: [
      { q: 'Which layer sits directly between Hardware and Application Software (Page 22)?', qUr: 'ہارڈویئر اور ایپلیکیشن سافٹ ویئر کے درمیان کون سی تہہ ہوتی ہے؟', options: ['User', 'System Software', 'Printer', 'Mouse'], ans: 1, explain: 'Hardware -> System Software -> Application Software -> User!' },
      { q: 'Which of these is a Mobile Operating System?', qUr: 'ان میں سے کون سا موبائل آپریٹنگ سسٹم ہے؟', options: ['Paint 3D', 'Android', 'Tux Paint', 'MS Word'], ans: 1, explain: 'Android aur iOS smartphones ke Operating Systems hain.' },
      { q: 'Software used to draw and edit images is:', qUr: 'تصویریں بنانے اور ایڈٹ کرنے والا سافٹ ویئر کون سا ہے؟', options: ['Paint 3D / Tux Paint', 'Device Driver', 'Calculator', 'Antivirus'], ans: 0, explain: 'Paint 3D aur Tux Paint drawing aur image editing ke liye hain!' },
      { q: 'A collection of related files stored together is kept inside a:', qUr: 'بہت سی فائلوں کو ترتیب سے رکھنے کے لیے کیا بنایا جاتا ہے؟', options: ['Cursor', 'Folder', 'Pixel', 'Speaker'], ans: 1, explain: 'Files ko tarteeb se rakhne ke liye Folder banaya jata hai.' },
      { q: 'Which software helps a printer communicate with Windows?', qUr: 'پرنٹر کو ونڈوز کے ساتھ جوڑنے والا سافٹ ویئر کون سا ہے؟', options: ['Game', 'Device Driver', 'Browser', 'Spreadsheet'], ans: 1, explain: 'Device Driver ek System Software hai jo hardware (printer) ko OS se jodta hai.' },
    ],
  },

  'cs-3': {
    topics: [
      {
        title: '3.1 What is a Problem & Algorithmic Thinking?',
        easyEn: 'A problem is a challenge we need to solve. Algorithmic Thinking means breaking a big problem into smaller sub-problems and writing clear step-by-step instructions.',
        romanUr: 'Agar koi bada kaam mushkil lage, toh usay chhote-chhote hisson (sub-problems) mein tod dein aur ek ek step likh lein—isi ko Algorithmic Thinking (ATPS) kehte hain!',
        urdu: 'الگورتھمک سوچ کا مطلب کسی بڑے مسئلے کو چھوٹے حصوں میں بانٹ کر مرحلہ وار حل نکالنا ہے۔',
      },
      {
        title: '3.2 Problem Solving Steps',
        easyEn: '1) Identify & understand the problem, 2) Break into smaller sub-problems, 3) Write an Algorithm (step-by-step plan), 4) Test and fix mistakes.',
        romanUr: 'Masla hal karne ke 4 steps: 1) Masla samjhein, 2) Chhote hisson mein baantein, 3) Tarteeb se Algorithm likhein, 4) Check karein ke sahi kaam kar raha hai ya nahi.',
        urdu: 'مسئلہ حل کرنے کے مراحل: مسئلہ سمجھنا، حصوں میں بانٹنا، الگورتھم لکھنا اور جانچنا۔',
      },
      {
        title: '3.3 Real-Life Algorithm Example',
        easyEn: 'Making a cup of tea or getting ready for school in order is an Algorithm! Order (Sequence) matters—you put on socks BEFORE shoes, not after!',
        romanUr: 'Subah school jane ke liye: 1) Uthna, 2) Wuzu/Brush, 3) Uniform pehanna, 4) Moze (socks) pehanna, 5) Joote pehanna. Agar tarteeb ulta kar dein toh kaam kharab ho jayega!',
        urdu: 'روزمرہ زندگی میں ترتیب کی اہمیت: جیسے موزے جوتوں سے پہلے پہنے جاتے ہیں، یہی ترتیب الگورتھم ہے۔',
      },
    ],
    qa: [
      { q: 'What is Algorithmic Thinking?', aEn: 'Algorithmic Thinking is a way of solving problems by breaking them into smaller parts and creating clear step-by-step rules (an algorithm).', aRoman: 'Kisi masle ko chhote hisson mein tod kar step-by-step hal nikalne ki soch ko Algorithmic Thinking kehte hain.' },
      { q: 'What is meant by Decomposing (breaking down) a problem?', aEn: 'Breaking a large, complex problem into smaller, easy-to-solve sub-problems.', aRoman: 'Ek bade mushkil kaam ko chhote asaan hisson mein taqseem karna taaki hal karna asaan ho jaye.' },
    ],
    quizzes: [
      { q: 'Breaking a big problem into smaller parts is helpful because:', qUr: 'بڑے مسئلے کو چھوٹے حصوں میں بانٹنے کا کیا فائدہ ہے؟', options: ['It becomes easier to solve', 'It becomes harder', 'Computer breaks', 'It wastes paper'], ans: 0, explain: 'Chhote hisse banana kaam ko bahut asaan kar deta hai!' },
      { q: 'In an algorithm, the correct order of steps is called:', qUr: 'الگورتھم میں مرحلوں کی صحیح ترتیب کو کیا کہتے ہیں؟', options: ['Sequence', 'Error', 'Hardware', 'Folder'], ans: 0, explain: 'Tarteeb (Sequence) sahi hona zaroori hai—step 1 ke baad step 2!' },
      { q: 'Which of these is a valid Algorithm step order for brushing teeth?', qUr: 'دانت صاف کرنے کا صحیح الگورتھم کون سا ہے؟', options: ['Brush -> Put paste -> Open cap', 'Open cap -> Put paste -> Brush teeth', 'Close cap -> Brush -> Put paste', 'Sleep -> Brush'], ans: 1, explain: 'Pehle dhakkan kholein, phir paste lagayein, phir brush karein!' },
      { q: 'What does ATPS stand for in Unit 3?', qUr: 'یونٹ 3 میں ATPS کا کیا مطلب ہے؟', options: ['All Time Play System', 'Algorithmic Thinking and Problem Solving', 'Auto Typing Print Sheet', 'Apple Tablet Power Supply'], ans: 1, explain: 'Unit 3 ka naam hi ATPS = Algorithmic Thinking and Problem Solving hai!' },
    ],
  },

  'cs-4': {
    topics: [
      {
        title: '4.1 What is Programming & Scratch?',
        easyEn: 'A computer program is a set of instructions given to a computer. Scratch is a visual block-based programming tool where you snap colorful blocks together to make stories and games.',
        romanUr: 'Computer ko kaam sikhane ke liye instructions likhne ko Programming kehte hain. Scratch mein code type nahi karna padta, bas rangin puzzle blocks jod kar games banate hain!',
        urdu: 'کمپیوٹر کو ہدایات دینے کو پروگرامنگ کہتے ہیں۔ سکریچ میں رنگین بلاکس جوڑ کر گیمز اور اینیمیشن بنائی جاتی ہیں۔',
      },
      {
        title: '4.2 Scratch Parts: Stage, Sprite & Blocks',
        easyEn: 'Stage is the white area where the action happens (center is X=0, Y=0). Sprite is the character (like the Scratch Cat). Blocks Palette has Motion, Looks, Control, and Events blocks.',
        romanUr: 'Scratch ke 3 main hisse: Stage (jahan game chalti hai), Sprite (billi ya character), aur Blocks Palette (Motion, Looks, Control ke rangin blocks). Green Flag dabane se script chalti hai!',
        urdu: 'اسٹیج وہ جگہ ہے جہاں گیم چلتی ہے، اسپرائٹ کردار کو کہتے ہیں اور بلاکس پیلیٹ میں کمانڈز ہوتی ہیں۔',
      },
      {
        title: '4.3 Sequence, Selection & Repetition (Loops)',
        easyEn: 'Sequence = running blocks one after another. Selection = making a decision (if...then). Repetition (Loop) = repeating blocks many times using Repeat or Forever blocks!',
        romanUr: 'Programming ke 3 pillars: 1) Sequence (line se chalna), 2) Selection (agar aisa ho toh yeh karo: IF), 3) Loop/Repetition (ek kaam baar-baar karna: Repeat 10 ya Forever!).',
        urdu: 'سیکوئنس کا مطلب ترتیب، سلیکشن کا مطلب شرط (If) اور لوپ کا مطلب کسی کام کو بار بار دہرانا ہے۔',
      },
      {
        title: '4.4 Variables, Events & Debugging',
        easyEn: 'A Variable stores a changing value (like Game Score). An Event starts a script (like "When Green Flag Clicked"). Debugging means finding and fixing errors (bugs) in your code.',
        romanUr: 'Score ya Lives save karne ke liye Variable banta hai. Green Flag click karna ek Event hai. Aur code mein ghalati (Bug) dhoondh kar theek karne ko Debugging kehte hain!',
        urdu: 'ویری ایبل میں نمبر محفوظ ہوتے ہیں (جیسے اسکور)۔ کوڈ کی غلطی ٹھیک کرنے کو ڈیبگنگ کہتے ہیں۔',
      },
    ],
    qa: [
      { q: 'What is a Sprite and what is the Stage in Scratch?', aEn: 'A Sprite is a movable character/object on the screen, and the Stage is the background area where Sprites perform actions.', aRoman: 'Sprite woh character (billi waghera) hai jo chalta hai, aur Stage woh maidan/screen hai jahan woh chalta hai.' },
      { q: 'What is a Loop (Repetition) in programming?', aEn: 'A Loop repeats a set of instructions multiple times without writing them again and again (e.g., Repeat 10, Forever).', aRoman: 'Kisi block ko baar-baar chalane ke liye Loop (Repeat ya Forever) istemal hota hai.' },
      { q: 'What is a Variable?', aEn: 'A Variable is a named container in memory used to store a value that can change during a program, such as Score or Timer.', aRoman: 'Variable ek dabba hai jis mein badalti hui qeemat (jaise game ka Score) save rakhi jati hai.' },
    ],
    quizzes: [
      { q: 'Which block starts a Scratch script when the user clicks the green button?', qUr: 'سکریچ میں گیم شروع کرنے کے لیے کون سا بلاک استعمال ہوتا ہے؟', options: ['Stop all', 'When Green Flag Clicked', 'Hide', 'Delete variable'], ans: 1, explain: '"When Green Flag Clicked" ek Event block hai jo script shuru karta hai!' },
      { q: 'To move a Sprite 10 times without dragging 10 Move blocks, use a:', qUr: 'ایک ہی کام کو 10 بار دہرانے کے لیے کون سا بلاک استعمال ہوگا؟', options: ['Repeat Loop', 'Say Hello', 'Background', 'Sound Volume'], ans: 0, explain: 'Repeat (10) Loop ek hi code ko 10 baar chala deta hai!' },
      { q: 'Where can you store a player’s Game Score that keeps changing?', qUr: 'گیم کا بدلتا ہوا اسکور محفوظ کرنے کے لیے کیا بنایا جاتا ہے؟', options: ['Sprite Costume', 'Variable', 'Monitor', 'Stage'], ans: 1, explain: 'Badalne wali value (Score) Variable mein store hoti hai.' },
      { q: 'What is the center point of the Scratch Stage?', qUr: 'سکریچ اسٹیج کا بالکل درمیانی نقطہ کیا ہوتا ہے؟', options: ['X=100, Y=100', 'X=0, Y=0', 'X=50, Y=0', 'X=-10, Y=-10'], ans: 1, explain: 'Scratch Stage ke bilkul beech mein X = 0 aur Y = 0 hota hai!' },
      { q: 'Finding and fixing mistakes in a program is called:', qUr: 'پروگرام میں غلطیاں ڈھونڈ کر ٹھیک کرنے کو کیا کہتے ہیں؟', options: ['Debugging', 'Looping', 'Deleting', 'Printing'], ans: 0, explain: 'Bug = ghalati, aur ghalati theek karna = Debugging!' },
    ],
  },

  'cs-5': {
    topics: [
      {
        title: '5.1 ICT Ethics & Plagiarism (Page 79)',
        easyEn: 'Ethics means knowing what is right and wrong. Plagiarism is copying someone else’s writing, homework, or idea and pretending it is yours—always give proper credit!',
        romanUr: 'Ethics matlab achi aadatein aur usool. Kisi aur ka kaam ya paragraph chura kar apna naam likhna "Plagiarism" (nakal/chori) kehlata hai—yeh ghalat hai!',
        urdu: 'آئی سی ٹی اخلاقیات کا مطلب ٹیکنالوجی کا صحیح استعمال ہے۔ کسی کا کام چرا کر اپنا نام دینا پلیجیرزم کہلاتا ہے۔',
      },
      {
        title: '5.2 Digital Piracy & Copyright',
        easyEn: 'Copyright protects the creator’s ownership of books, songs, and software. Digital Piracy is illegally copying or selling paid software, movies, or games without permission.',
        romanUr: 'Kisi ki banayi hui movie, book ya game bina ijazat copy karke bechna Digital Piracy hai. Asal maalik ke haq ko Copyright kehte hain.',
        urdu: 'کسی کی کتاب یا سافٹ ویئر کی غیر قانونی نقل بنانا ڈیجیٹل پائریسی کہلاتا ہے۔',
      },
      {
        title: '5.3 Cyber Safety, Privacy & Health',
        easyEn: 'Never share your password, home address, or phone number with strangers online. Sit straight, take screen breaks (20-20-20 rule) to protect your eyes and back.',
        romanUr: 'Online kisi ajnabi ko apna password, ghar ka pata ya photo na dein! Aur aankhon ki hifazat ke liye har 20 minute baad screen se nazar hata kar door dekhein.',
        urdu: 'اپنا پاسورڈ اور ذاتی معلومات اجنبیوں کو نہ بتائیں، اور آنکھوں کی حفاظت کے لیے اسکرین سے وقفہ لیں۔',
      },
    ],
    qa: [
      { q: 'What is Plagiarism?', aEn: 'Plagiarism is copying another person’s work, text, or idea without permission or credit and showing it as your own.', aRoman: 'Kisi doosre ki likhai ya idea ko bina bataye apna bana kar pesh karna Plagiarism hai.' },
      { q: 'Write 3 Cyber Safety rules for students.', aEn: '1) Never share passwords, 2) Do not talk to strangers online, 3) Tell parents/teachers if something looks unsafe.', aRoman: '1) Password share na karein, 2) Ajnabi logon se chat na karein, 3) Koi ghalat cheez dikhe toh ammi-abbu ko batayein.' },
    ],
    quizzes: [
      { q: 'Copying a paragraph from the internet into your school project without credit is:', qUr: 'انٹرنیٹ سے مضمون نقل کر کے اپنا نام لکھ دینا کیا کہلاتا ہے؟', options: ['Algorithm', 'Plagiarism', 'Debugging', 'Hardware'], ans: 1, explain: 'Bina credit diye kisi ka kaam apna batana Plagiarism hai!' },
      { q: 'Illegally copying and selling paid software or movies is called:', qUr: 'فلموں یا سافٹ ویئر کی غیر قانونی نقل بنانا کیا کہلاتا ہے؟', options: ['Digital Piracy', 'Ethics', 'Formatting', 'Scratch'], ans: 0, explain: 'Bina ijazat software/movies copy karne ko Digital Piracy kehte hain.' },
      { q: 'What should you NEVER share with strangers on the internet?', qUr: 'انٹرنیٹ پر اجنبی لوگوں کو کبھی کیا نہیں بتانا چاہیے؟', options: ['Favorite color', 'Password & Home Address', 'Favorite sport', 'Weather'], ans: 1, explain: 'Password aur ghar ka pata hamesha secret rakhna chahiye!' },
      { q: 'To protect your eyes while using a Chromebook, you should:', qUr: 'کمپیوٹر استعمال کرتے وقت آنکھوں کی حفاظت کے لیے کیا کریں؟', options: ['Sit very close in the dark', 'Take regular screen breaks', 'Never blink', 'Increase brightness to max at night'], ans: 1, explain: 'Thodi der baad screen se nazar hata kar break lena aankhon ke liye acha hai.' },
    ],
  },

  'cs-6': {
    topics: [
      {
        title: '6.1 Who is an Entrepreneur?',
        easyEn: 'An Entrepreneur is a person who comes up with a new idea, takes a calculated risk, and starts a new business to solve people’s problems.',
        romanUr: 'Entrepreneur woh himmat wala shakhs hai jo naye idea ke sath apna karobar shuru karta hai aur logon ki zaroorat poori karta hai.',
        urdu: 'انٹرپرینیور وہ شخص ہے جو نئے خیال کے ساتھ اپنا کاروبار شروع کرتا ہے اور لوگوں کے مسائل حل کرتا ہے۔',
      },
      {
        title: '6.2 Digital Entrepreneurship (Online Business)',
        easyEn: 'In the digital age, entrepreneurs use websites, apps, and social media to sell products or services worldwide (like Daraz, Foodpanda, or teaching online!).',
        romanUr: 'Aaj kal internet aur mobile se ghar baithe online karobar ho sakta hai—jaise Daraz par cheezein bechna, Foodpanda, ya online padhana. Isay Digital Entrepreneurship kehte hain!',
        urdu: 'ڈیجیٹل دور میں انٹرنیٹ، ویب سائٹ اور موبائل ایپس کے ذریعے آن لائن کاروبار کیا جاتا ہے۔',
      },
      {
        title: '6.3 Steps of the Entrepreneurship Process',
        easyEn: '1) Find a Problem/Idea, 2) Plan the Product/Cost, 3) Build a small Sample, 4) Launch & Promote digitally, 5) Improve from Customer Feedback.',
        romanUr: 'Naya kaam shuru karne ke 5 steps: 1) Idea sochein, 2) Plan aur kharcha dekhein, 3) Chhota namoona banayein, 4) Online launch karein, 5) Gahak ki rai se behtar banayein.',
        urdu: 'کاروبار شروع کرنے کے مراحل: خیال سوچنا، منصوبہ بنانا، نمونہ تیار کرنا، لانچ کرنا اور بہتر بنانا۔',
      },
    ],
    qa: [
      { q: 'Define Entrepreneurship.', aEn: 'Entrepreneurship is the process of creating, launching, and running a new business using innovative ideas.', aRoman: 'Naye ideas aur mehnat se apna naya karobar shuru karne aur chalane ko Entrepreneurship kehte hain.' },
      { q: 'Give 2 examples of Digital Entrepreneurship in Pakistan.', aEn: 'Online shopping stores (e-commerce like Daraz), food delivery apps (Foodpanda), and online tutoring websites.', aRoman: 'Pakistan mein Daraz (online shopping) aur Foodpanda (food delivery) digital business ki mashoor misalein hain.' },
    ],
    quizzes: [
      { q: 'Starting an online store to sell handmade crafts on the internet is an example of:', qUr: 'انٹرنیٹ پر آن لائن دکان کھول کر چیزیں بیچنا کس کی مثال ہے؟', options: ['Digital Piracy', 'Digital Entrepreneurship', 'Hardware Error', 'Plagiarism'], ans: 1, explain: 'Internet par naya karobar chalana Digital Entrepreneurship hai!' },
      { q: 'What is the FIRST step in starting a new business?', qUr: 'نیا کاروبار شروع کرنے کا پہلا قدم کیا ہوتا ہے؟', options: ['Finding a problem & creative idea', 'Closing the shop', 'Deleting files', 'Fighting customers'], ans: 0, explain: 'Har kamyab business ek achhe Idea aur logon ki zaroorat samajhne se shuru hota hai!' },
      { q: 'How do Digital Entrepreneurs reach customers quickly?', qUr: 'ڈیجیٹل کاروباری لوگ گاہکوں تک جلدی کیسے پہنچتے ہیں؟', options: ['Only hand-written letters', 'Websites, Apps & Social Media', 'No internet', 'Typewriter'], ans: 1, explain: 'Websites, Apps aur Social Media se poori duniya ke gahak mil sakte hain.' },
    ],
  },
};