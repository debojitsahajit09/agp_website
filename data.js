/* Aryabhata Ganit Pathshala: everything on the website that changes over time.
   Edit the text between the quotes, save, and reload the page.

   PHOTOS OF PEOPLE
   Put a portrait in images/people/ and name it after the person, in small letters
   with hyphens: "Nadid Hossain Ador" -> images/people/nadid-hossain-ador.jpg
   It appears by itself inside the club's card frame.

   READY-MADE PHOTO CARDS (the ones posted on Facebook)
   Put the finished card in images/cards/ under the same name. It then replaces
   the whole card. Until a photo or card is there, the person's initials show.  */

window.AGP = {

  /* ---------- Advisors. "message" is the বাণী and stays in Bangla. ---------- */
  advisors: [
    /* The page shows "about", which is in the club's own words.
       When Sir has given his own message, put it in "message" and set approved: true; the page then shows it with his name. */
    { name: "Rezaul Karim", bn: "রেজাউল করিম", approved: false, message: "",
      about: "২০১৭ সালে রেজাউল করিম স্যারের হাত ধরে আর্যভট্ট গণিত পাঠশালার যাত্রা শুরু। শিক্ষার্থীদের মন থেকে গণিতের ভয় দূর করাই ছিল তাঁর লক্ষ্য।\n\nরাজবাড়ী সরকারি উচ্চ বিদ্যালয়ের এই শিক্ষকের দেখানো পথেই আজও প্রতি শুক্রবার শিক্ষার্থীরা একসঙ্গে বসে, প্রশ্ন করে আর নিজের চেষ্টায় সমাধান খুঁজে নেয়।" },
    { name: "Syed Siddiqur Rahman", bn: "সৈয়দ সিদ্দিকুর রহমান", approved: false, message: "",
      about: "রাজবাড়ী একাডেমির সভাপতি সৈয়দ সিদ্দিকুর রহমান স্যার আমাদের উপদেষ্টা।\n\nদ্বিতীয় গণিত ও বিজ্ঞান উৎসবে তিনি আমাদের সঙ্গে ছিলেন, আমাদের ম্যাগাজিনের দ্বিতীয় সংখ্যার প্রকাশনাতেও অংশ নিয়েছেন। তাঁর উপস্থিতি ও পরামর্শ আমাদের বড় অনুপ্রেরণা।" },
    { name: "Prof. Dr. Md. Iqbal Hossain", bn: "অধ্যাপক ডা. মো. ইকবাল হোসেন", approved: false, message: "",
      about: "অধ্যাপক ডা. মো. ইকবাল হোসেন স্যার একজন চিকিৎসক, রাজবাড়ী একাডেমির সাধারণ সম্পাদক এবং আমাদের উপদেষ্টা।\n\nউৎসবের মঞ্চে শিক্ষার্থীদের সামনে তাঁর প্রাণবন্ত উপস্থিতি আমাদের উৎসাহ দেয়। এগিয়ে চলার পথে তাঁর পরামর্শ আমাদের সাহস জোগায়।" }
  ],

  /* Messages from the two office-holders, also in Bangla. */
  messages: [
    { name: "Shafayat Ahammed Sifat", role: "President", message: "" },
    { name: "Nadid Hossain Ador", role: "General Secretary", message: "" }
  ],

  /* ---------- Help for the Friday classes. Each link: [title, address, what it is for].
     Class notes of your own go in "notes" and show first, for example
     ["Notes, 8 January", "notes/physics-8-january.pdf", "Motion in a straight line"]. ---------- */
  classHelp: {
    everyone: [
      ["NCTB textbooks", "https://nctb.gov.bd/pages/publications", "The official school textbooks, from the National Curriculum and Textbook Board."],
      ["Khan Academy in Bangla", "https://bn.khanacademy.org/", "Free video lessons and exercises in Bangla."]
    ],
    subjects: [
      { name: "Mathematics", bn: "গণিত", sign: "a² + b²", topics: ["Number theory", "Geometry", "Algebra", "Combinatorics"], notes: [], links: [
        ["Alcumus", "https://artofproblemsolving.com/alcumus", "Practice problems that get harder as you improve. Needs a free account."],
        ["Art of Problem Solving resources", "https://artofproblemsolving.com/resources", "Free tools and reading for people who like problems."],
        ["BdMO question papers", "https://matholympiad.org.bd/bdmo-questions", "Try one regional problem before each class."]] },
      { name: "Physics", bn: "পদার্থবিজ্ঞান", sign: "F = ma", topics: ["Motion", "Force and energy", "Light", "Electricity"], notes: [], links: [
        ["PhET simulations", "https://phet.colorado.edu/", "Change the forces, springs and circuits yourself and watch what happens."],
        ["OpenStax physics books", "https://openstax.org/k12/physics", "Free physics textbooks to read online."]] },
      { name: "Chemistry", bn: "রসায়ন", sign: "H₂O", topics: ["Atoms", "Periodic table", "Bonding", "Reactions"], notes: [], links: [
        ["PhET simulations", "https://phet.colorado.edu/", "Build atoms and molecules on the screen. Choose Chemistry in the menu."],
        ["OpenStax science books", "https://openstax.org/new-subjects/science-books", "Free chemistry textbooks, with other sciences."]] },
      { name: "Robotics", bn: "রোবোটিক্স", sign: "while (1)", topics: ["Circuits", "Sensors", "Arduino", "Programming"], notes: [], links: [
        ["Getting started with Arduino", "https://docs.arduino.cc/learn/starting-guide/getting-started-arduino", "What the board, sensors and motors do."],
        ["Arduino built-in examples", "https://docs.arduino.cc/built-in-examples/", "Short programs to try one at a time, starting with a blinking light."],
        ["Tinkercad Circuits", "https://www.tinkercad.com", "Build and test a circuit in the browser, with no kit. Needs a free account."]] }
    ]
  },

  /* ---------- Olympiad resources. Each link: [title, address, what it is for]. ---------- */
  resources: [
    { name: "Math Olympiad", bn: "গণিত অলিম্পিয়াড", sign: "∑", links: [
      ["BdMO question papers", "https://matholympiad.org.bd/bdmo-questions", "Past regional and national papers from the Bangladesh Mathematical Olympiad."],
      ["BdMO book list", "https://matholympiad.org.bd/math-related-book-list", "Books the olympiad committee suggests."],
      ["IMO problems", "https://www.imo-official.org/problems.aspx", "Every International Mathematical Olympiad paper since 1959."],
      ["Where do I start?", "https://web.evanchen.cc/wherestart.html", "Evan Chen's guide for beginners to proof problems, with books and practice sources."]] },
    { name: "Physics Olympiad", bn: "ফিজিক্স অলিম্পিয়াড", sign: "λ", links: [
      ["Bangladesh Physics Olympiad", "https://www.bdpho.org", "The website of the national olympiad."],
      ["IPhO past papers", "https://www.ipho-new.org/documentations/#Past-IPhO-Problems-and-Solutions", "International Physics Olympiad problems with solutions."]] },
    { name: "Robot Olympiad", bn: "রোবট অলিম্পিয়াড", sign: "⚙", links: [
      ["World Robot Olympiad Bangladesh", "https://wrobd.org/", "Seasons, categories and national rulebooks."],
      ["World Robot Olympiad", "https://wro-association.org/", "The international site, with game rules for each season."]] },
    { name: "Chemistry Olympiad", bn: "রসায়ন অলিম্পিয়াড", sign: "⬡", links: [
      ["IChO preparatory problems", "https://www.icho.sk/preparatory-problems/", "Practice sets with solutions, from 2001 to 2019."],
      ["IChO competition problems", "https://www.icho.sk/competition-problems/", "Past papers of the International Chemistry Olympiad."]] },
    { name: "Informatics Olympiad", bn: "ইনফরমেটিক্স অলিম্পিয়াড", sign: "{ }", links: [
      ["International Olympiad in Informatics", "https://ioinformatics.org", "The official site, with contests, tasks and a journal."],
      ["BdOI 2016 problems", "https://codeforces.com/topic/49859/en2", "A past Bangladesh informatics contest to try on Codeforces."]] },
    { name: "Astronomy Olympiad", bn: "জ্যোতির্বিজ্ঞান অলিম্পিয়াড", sign: "☉", links: [
      ["Bangladesh Olympiad on Astronomy and Astrophysics", "https://bdoaa.org", "Registration, syllabus and past papers."]] },
    { name: "Biology Olympiad", bn: "জীববিজ্ঞান অলিম্পিয়াড", sign: "✿", links: [
      ["Bangladesh Biology Olympiad", "https://bdbo.org", "Syllabus, question pattern and sample questions."]] },
    { name: "More practice papers", bn: "আরও অনুশীলন", sign: "✎", links: [
      ["Indian national olympiad papers", "https://olympiads.hbcse.tifr.res.in/?p=8536", "Question papers in mathematics, physics, chemistry, biology, astronomy and junior science."]] }
  ],

  /* ---------- Executive Committee 2026 ---------- */
  committee: [
    ["President", ["Shafayat Ahammed Sifat"]],
    ["General Secretary", ["Nadid Hossain Ador"]],
    ["Vice President (Academic)", ["Aminul Islam"]],
    ["Vice President (Organizing)", ["Mehedi Hasan Mreedul"]],
    ["Vice President (Finance)", ["Fardin Bari"]],
    ["Vice President (Communication)", ["Md. Raihan Ullah Rudro"]],
    ["Vice President (Event Management)", ["Masfik Hasan"]],
    ["Joint Secretary", ["Maksudur Rahman (Tonmoy)", "Shaharear Hossain (Udoy)"]],
    ["Treasurer", ["Md. Emon Sarder"]],
    ["Assistant Treasurer", ["Md Haris-Ul-Islam"]],
    ["Academic Coordinator", ["Rubaiya Sultana Srishty", "Nazmul Ahsan Shakib"]],
    ["Assistant Academic Coordinator", ["Md Rayhan Bishwas"]],
    ["Organizing Secretary", ["Muhaimin Ahmed", "A. N. M Ansari (Nabil)"]],
    ["Assistant Organizing Secretary", ["Shafayet Rudro", "Puja Das"]],
    ["Office Secretary", ["Muzahid Islam"]],
    ["Publication Secretary", ["Akram Choudhury"]],
    ["Assistant Publication Secretary", ["Mahbubul Hasan Sijan"]],
    ["Publicity Secretary", ["Emtius Hasan Risat"]],
    ["Assistant Publicity Secretary", ["Ihsanul Islam Tanim", "Naziah Anjum"]],
    ["Executive Member", ["Humayra Khan Doa", "Amit Das", "Enamul Karim Dipto", "Debojit Saha Jit", "Md Shafayet Bishwas", "Rohan Datta", "Wahid Tausif Sejan", "Ashik Ilahi Alif", "Saif Alam Rohit"]]
  ],

  /* ---------- Upcoming events. When one is over, move it to "past". ---------- */
  upcoming: [
    { start: "2027-01-01", end: "2027-01-01", title: "Shiter Onkoshala", bn: "শীতের অঙ্কশালা", subject: "Mathematics", where: "Rajbari Government High School, Rajbari", time: "From 9 am", poster: "shiter-onkoshala-2027", text: "The first gathering of the new year, from 9 am at Rajbari Government High School." },
    { start: "2027-03-12", end: "2027-03-13", title: "Roboverse", bn: "রোবোভার্স", subject: "Robotics", text: "Our robotics festival returns for two days of sessions, demonstrations and student projects." },
    { start: "2027-04-23", end: "2027-04-24", title: "Math and Science Festival 2027", bn: "গণিত ও বিজ্ঞান উৎসব ২০২৭", subject: "Annual festival", main: true, text: "The biggest event of our year, held over two days for school and college students. Our target is more than 1,000 participants and visitors." },
    { start: "2027-05-21", end: "2027-05-22", title: "Kazi Motahar Hossain Chess Tournament", bn: "কাজী মোতাহার হোসেন দাবা টুর্নামেন্ট", subject: "Chess", text: "Two days of over-the-board chess for students." },
    { start: "2027-07-16", end: "2027-07-17", title: "Programming Camp", bn: "প্রোগ্রামিং ক্যাম্প", subject: "Programming", text: "A new two-day camp on writing programs and solving problems with them." },
    { start: "2027-09-17", end: "2027-09-18", title: "Sharat Math Camp", bn: "শরৎ ম্যাথ ক্যাম্প", subject: "Mathematics", text: "Our autumn camp, with two full days of mathematics." },
    { start: "2027-10-11", end: "2027-10-11", title: "Physics Camp", bn: "পদার্থবিজ্ঞান ক্যাম্প", subject: "Physics", text: "One day given entirely to physics and physics olympiad problems." },
    { start: "2027-12-17", end: "2027-12-18", title: "Winter Math Camp", bn: "শীতকালীন ম্যাথ ক্যাম্প", subject: "Mathematics", text: "We close the year the way we begin it, with mathematics." }
  ],

  /* ---------- Past events. "photos" are file numbers in images/ with a caption. ---------- */
  past: [
    { id: "festival-4", title: "4th Math and Science Festival", bn: "চতুর্থ গণিত ও বিজ্ঞান উৎসব", when: "16 January 2026", where: "Rajbari Government Girls' High School", kind: "Festival", figure: "180", figureLabel: "registered students",
      text: "Students from Class 3 to Class 12 took part in olympiads, contests and exhibitions. They came from more than 25 institutions, in Rajbari and also in Faridpur, Kushtia and Dhaka.",
      happened: ["Math, Physics and Science Olympiads", "Science projects and wall magazines", "Science articles, fiction and non-fiction", "Rubik's Cube and Sudoku contests"],
      more: ["Registration was 150 taka.", "Between them, the 180 students made 698 event entries. Where a student's gender was recorded, 44% were girls (64 of 146)."],
      bars: [["Registrations by category", [["Primary (Class 3 to 5)", 47], ["Junior (Class 6 to 8)", 52], ["Secondary (Class 9 to 10)", 62], ["Higher Secondary (Class 11 to 12)", 19]]],
             ["Entries by event", [["Math Olympiad", 166], ["Science article writing", 143], ["Sudoku and Rubik's Cube", 141], ["Science and Physics Olympiads", 128], ["Science project and wall magazine", 120]]]],
      photos: [] },
    { id: "festival-3", title: "3rd Math and Science Festival", bn: "তৃতীয় গণিত ও বিজ্ঞান উৎসব", when: "28 December 2024", where: "Rajbari Government High School", kind: "Festival", figure: "450+", figureLabel: "registrations",
      happened: ["Written examinations", "Discussion with the guests", "Medals and certificates at the closing ceremony"],
      text: "A full day of examinations, discussion and prize giving at Rajbari Government High School, with Professor Dr. Mohammad Kaykobad among the guests.",
      more: ["Guests visited the examination halls and spoke with students. Winners received medals and certificates at the closing ceremony."],
      photos: [[13, "Winners with their certificates and medals"], [45, "The guests on the main stage"], [23, "Participants gather on the festival ground"], [33, "Prize giving on the main stage"], [3, "Guests are welcomed with flowers"], [14, "Students with guests and organisers"], [5, "Guests visit an examination hall"]] },
    { id: "festival-2", title: "2nd Math and Science Festival", bn: "দ্বিতীয় গণিত ও বিজ্ঞান উৎসব", when: "27 October 2023", where: "Rajbari Government High School", kind: "Festival", figure: "950+", figureLabel: "registrations",
      happened: ["Written examinations", "Rubik's Cube contest", "Student project exhibition", "Launch of our second magazine"],
      text: "Our largest festival so far, with written examinations, a Rubik's Cube contest and a student project exhibition. Professor Dr. Mohammad Kaykobad attended.",
      more: ["The second issue of our magazine was published for the occasion."],
      photos: [[22, "The crowd at the main stage"], [0, "Prize giving on stage"], [35, "Organisers and volunteers"], [25, "A guest addresses the students"], [50, "Guests launch the second issue of our magazine"], [49, "A guest looks closely at a student's telescope model"], [47, "A commemorative crest is presented to a guest"], [48, "Guests are shown around the wall magazines and projects"], [17, "Guests visit the project exhibition"], [28, "The Rubik's Cube contest"], [16, "Cover of the second issue of our magazine"], [32, "Rubik's Cube contestants"]] },
    { id: "festival-1", title: "1st Math and Science Festival", bn: "প্রথম গণিত ও বিজ্ঞান উৎসব", when: "Before 2023", where: "Rajbari", kind: "Festival", figure: "500+", figureLabel: "registrations",
      happened: ["The first festival of the club", "Students from across the district on one stage"],
      text: "The festival that started it all. It brought students from across the district onto one stage and began a yearly tradition of mathematics and science in Rajbari.", more: [], photos: [] },
    { id: "sharat-camp-2026",
      poster: 'sharat-camp-2026', title: "Sharat Math Camp 2026", bn: "শরৎ ম্যাথ ক্যাম্প", when: "23 to 24 October 2026", where: "Rajbari Government High School", kind: "Camp", figure: "2", figureLabel: "days of mathematics",
      text: "Our two-day autumn mathematics camp, which ended with medals for the students who did best.", more: [], photos: [[40, "A full class at the camp"], [38, "Working through a problem set"], [39, "Younger students at the camp"]] },
    { id: "weekly-workshop", title: "Weekly math workshop", bn: "সাপ্তাহিক গণিত কর্মশালা", when: "Through the year", where: "Rajbari Government High School", kind: "Workshop",
      text: "Students and club members sit down with problems together, week after week. It is where most of our members began.", more: [],
      photos: [[51, "A club member works through a problem at the board"], [41, "A problem is explained at the board"], [42, "Students at a weekly workshop"]] },
    { id: "roboverse-2", title: "Roboverse 2.0", bn: "রোবোভার্স ২.০", when: "2026", kind: "Robotics", figure: "2nd", figureLabel: "edition",
      text: "Our own robotics event, with talks, projector sessions and an introduction to building robots.",
      more: [],
      photos: [[10, "Students hold up their Roboverse notebooks"], [4, "A talk on robotics"], [11, "A robotics class with the projector"], [21, "A multimedia session"]] },
    { id: "chess-3", title: "3rd Kazi Motahar Hossain Chess Tournament", bn: "তৃতীয় কাজী মোতাহার হোসেন দাবা টুর্নামেন্ট", when: "2026", kind: "Chess", figure: "3rd", figureLabel: "edition",
      text: "Chess teaches patience and planning, so it has its own tournament here, named after the scholar and chess champion Kazi Motahar Hossain.", more: [],
      photos: [[30, "The tournament ceremony"], [37, "Two contestants at the board"], [20, "Girls competing in the tournament"], [12, "A game in progress"], [43, "Two generations across one board"], [44, "A tournament game against the clock"]] },
    { id: "mini-camp", title: "Mini Camp", bn: "মিনি ক্যাম্প", when: "A short camp", where: "Rajbari Government High School", kind: "Camp",
      text: "A short camp of classes and problem solving, taught by club members at the blackboard.", more: [],
      photos: [[15, "Group photo at the end of the camp"], [29, "A class at the camp"], [36, "Students attending the camp"], [1, "Working through a problem on the board"], [6, "Listening closely"]] },
    { id: "school-workshops", title: "Math workshops in schools", bn: "স্কুলে স্কুলে গণিত কর্মশালা", when: "Through the year", where: "Schools across Rajbari", kind: "Outreach",
      text: "We go to schools with mathematics that is friendly and hands-on, so that young students meet the subject without fear.", more: [],
      photos: [[24, "Girls taking part in a workshop"], [7, "Young students at a workshop"], [19, "A math workshop in the classroom"], [18, "Talking with students"], [34, "Club members lead a workshop"]] },
    { id: "science-fair-46", title: "46th National Science and Technology Fair", bn: "৪৬তম জাতীয় বিজ্ঞান ও প্রযুক্তি মেলা", when: "46th edition", kind: "Competition", figure: "6th", figureLabel: "in Bangladesh",
      text: "The club came first in project presentation at upazila and district level, then sixth at national level.", more: [], photos: [] },
    { id: "science-fair-45", title: "45th National Science and Technology Fair", bn: "৪৫তম জাতীয় বিজ্ঞান ও প্রযুক্তি মেলা", when: "45th edition", kind: "Competition", figure: "1st", figureLabel: "in the district",
      text: "The club came first in project presentation, in the special group, at upazila and district level with its project Digital Shopping Complex.", more: [],
      photos: [[8, "The project on display: Digital Shopping Complex"], [9, "The club's stall in the special group"], [2, "First-place certificate from the Deputy Commissioner's office"]] }
  ],

  /* ---------- Recent activity, newest first. "go" is the id of a past event, or "". ---------- */
  recent: [
    { when: "December 2026", title: "Weekly math workshop", text: "Students and club members work through problems together at Rajbari Government High School.", photo: 51, go: "weekly-workshop" },
    { when: "23 to 24 October 2026", title: "Sharat Math Camp", text: "Two days of mathematics, ending with medals for the best performers.", photo: 40, go: "sharat-camp-2026" },
    { when: "2026", title: "Workshops in schools", text: "Club members visited school classrooms, among them Rajbari Collectorate School, with puzzles and prizes.", photo: 7, go: "school-workshops" },
    { when: "2026", title: "Roboverse 2.0", text: "Robotics talks and projector sessions, with a Roboverse notebook to work in.", photo: 10, go: "roboverse-2" },
    { when: "2026", title: "3rd Kazi Motahar Hossain Chess Tournament", text: "Students and grown-ups met across the chessboard.", photo: 43, go: "chess-3" },
    { when: "16 January 2026", title: "4th Math and Science Festival", text: "180 registered students from more than 25 institutions came to Rajbari Government Girls' High School.", photo: 0, go: "festival-4", plain: true }
  ],

  /* Two more photos for the gallery that belong to no single event. */
  /* Work that happens around the events. */
  togetherPhotos: [[53, "Club members at a get-together"], [52, "Sharing a meal"]],
  behindPhotos: [[46, "Members paint the digits of pi along the road at night"]],
  extraPhotos: [[26, "Students with their medals and certificates"], [31, "Medal winners at a math festival"]],

  /* ---------- Friday classes in 2027. One subject means a two-hour Ramadan class. ---------- */
  fridays: {
  "2027-01-08": ["Physics", "Chemistry"],
  "2027-01-15": ["Robotics", "Mathematics"],
  "2027-01-22": ["Physics", "Mathematics"],
  "2027-01-29": ["Chemistry", "Mathematics"],
  "2027-02-05": ["Physics", "Chemistry"],
  "2027-02-12": ["Mathematics"],
  "2027-02-19": ["Physics"],
  "2027-02-26": ["Robotics"],
  "2027-03-05": ["Chemistry"],
  "2027-03-19": ["Robotics", "Mathematics"],
  "2027-03-26": "Closed: Independence Day",
  "2027-04-02": ["Physics", "Chemistry"],
  "2027-04-09": ["Robotics", "Mathematics"],
  "2027-04-16": ["Physics", "Mathematics"],
  "2027-04-30": ["Chemistry", "Mathematics"],
  "2027-05-07": ["Physics", "Chemistry"],
  "2027-05-14": ["Robotics", "Mathematics"],
  "2027-05-28": ["Chemistry", "Mathematics"],
  "2027-06-04": ["Physics", "Chemistry"],
  "2027-06-11": ["Robotics", "Mathematics"],
  "2027-06-18": ["Physics", "Mathematics"],
  "2027-06-25": ["Chemistry", "Mathematics"],
  "2027-07-02": ["Physics", "Chemistry"],
  "2027-07-09": ["Robotics", "Mathematics"],
  "2027-07-23": ["Physics", "Mathematics"],
  "2027-07-30": ["Chemistry", "Mathematics"],
  "2027-08-06": ["Physics", "Chemistry"],
  "2027-08-13": ["Robotics", "Mathematics"],
  "2027-08-20": ["Physics", "Mathematics"],
  "2027-08-27": ["Chemistry", "Mathematics"],
  "2027-09-03": ["Physics", "Chemistry"],
  "2027-09-10": ["Robotics", "Mathematics"],
  "2027-09-24": ["Physics", "Mathematics"],
  "2027-10-01": ["Physics", "Chemistry"],
  "2027-10-08": "Closed: Durga Puja",
  "2027-10-15": ["Robotics", "Mathematics"],
  "2027-10-22": ["Physics", "Mathematics"],
  "2027-10-29": ["Chemistry", "Mathematics"],
  "2027-11-05": ["Physics", "Chemistry"],
  "2027-11-12": ["Robotics", "Mathematics"],
  "2027-11-19": ["Physics", "Mathematics"],
  "2027-11-26": ["Chemistry", "Mathematics"],
  "2027-12-03": ["Physics", "Chemistry"],
  "2027-12-10": ["Robotics", "Mathematics"],
  "2027-12-24": ["Physics", "Mathematics"],
  "2027-12-31": ["Chemistry", "Mathematics"]
  }
};
