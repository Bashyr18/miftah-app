"""What a designer has to know before judging Miftāḥ. tools/design/build.py puts this in the design-review file twice: as pages people read,
and as plain data (the script tag with id "miftah-design") for a design agent. Sizes and colours are read from the style sheets, never typed here."""

ABOUT = {
 'name': 'Miftāḥ (مِفْتَاح, the key)',
 'what': 'A guided Islamic homeschool for ages 2 to 18, as an Android app and a Windows app. One family, several children, one record kept on their own devices. It works without the internet, has no account, no advertising and no tracking.',
 'idea': 'Learning is a real house. The first thing a family sees is a real pair of carved doors (Cairo, about 1325, rosewood and ivory). Each subject is a room behind a door, each lesson learned is a key, and light means remembering: what is remembered is lit, what is being forgotten dims.',
 'feel': ['Real photographs of real things, lit warmly. Never clip art, stock people, or pictures that look machine-made.', 'Rosewood, ivory and lamplight for the house. Plain plaster and paper wherever someone has to read or work.', 'Ink-teal is for what can be done. Gold is only for what has been earned.', 'Calm. One main thing on a page, room round it, and nothing that moves without a reason.', 'It grows up with the learner: large and warm at three, plain and exact at sixteen.'],
}

AGES = [  # stage, ages, what is different (docs/AGE-UX.md)
 ['Little Steps', '2 to 4', 'One big card and a grown-up beside the child. No reading needed, never scored.', '72 px', '10 min', 'safa'],
 ['Explorers', '5 to 7', 'A courtyard with one next door. Prompts are spoken.', '60 px', '20 min', 'yusuf'],
 ['Seekers', '8 to 11', 'A day path to follow, keys and lanterns to earn.', '50 px', '40 min', 'maryam'],
 ['Builders', '12 to 14', 'A clean list for today, a goal, exams. Smaller, squarer, no gradients.', '46 px', '75 min', 'bilal'],
 ['Scholars', '15 to 18', 'The student runs the day: exam countdown, essays, papers, a transcript.', '44 px', '120 min', 'huda'],
]

KEEP = [  # advice that breaks one of these cannot be used
 ['Pictures', ['No faces and no people. Hands at work are the most that is ever shown.', 'No picture of a prophet, an angel or a Companion, not even a silhouette or a light.', 'Real photographs and museum pieces in the public domain. The credit is on the sources page, not under the picture a child is learning from.', 'Maps show land and water only: no borders and no disputed names.']],
 ['Sound', ['No music, bells or chimes anywhere. Only the human voice, and soft clicks that start switched off.']],
 ['The Qurʾān', ['Never turned into a game, never scrambled, never scored or judged by a machine. A person listens, or the child marks their own.', 'Its text and translations come from checked sources and are never reworded, cut to fit or decorated over.', 'The word used is “Translation”. The basmalah has its own line.']],
 ['Learning', ['No points, streaks, leaderboards or confetti. A key means the child answered without help, and later that they still remember.', 'Help is always welcome and is recorded honestly as help.', 'Under five there is no score at all.']],
 ['Two languages', ['English and Arabic are equals. Arabic runs right to left, with its own type and its own digits (٠١٢٣), and is written, not translated word by word.', 'Every idea must work in both. Text in Arabic is often shorter but stands taller.']],
 ['Privacy', ['No sign-in, no sharing feed, no notices that pull a child back. One quiet reminder a day, only if a parent turns it on.']],
 ['Words', ['Short, warm, plain English a tired parent can read once. No jargon, no slogans, no false praise.', 'Say what happens next. An error says what is safe and what to do.']],
]

ASK = ['Judge the pages at their own size: use Devices in the review panel, or open this file at that width.', 'Look at the same page for a child of 6 and one of 16 before suggesting one design for both.', 'Check every suggestion in Arabic and at night.', 'Say which page, which size, which language, what is wrong for the person using it, and what to change. Name the token or style sheet where you can.', 'Suggest changes that make the one system stronger, before suggesting new parts.']

CANNOT = [  # the app does these; a page in a browser cannot, and its absence here is not a fault
 ['The home-screen widget, the daily reminder and the notification', 'Android'], ['Recording a child’s recitation, or a parent’s voice. The buttons are here; nothing is recorded', 'both'],
 ['Joining the phone and the computer over the home Wi-Fi. The pages are here, with a made-up computer', 'both'], ['Touch feedback you can feel, and the system bars taking the page’s colour', 'Android'],
 ['Saving, opening and sharing files, and choosing photos. A note says what the app would do', 'both'], ['The app’s own voice clips and downloaded recitation. Recitation here plays from the internet; other words use the browser’s voice', 'both'],
 ['The Windows title bar, the tray, zoom, focus mode and saving straight to PDF. Print opens the browser’s print window', 'Windows'], ['Pressure from a pen is felt only if this browser and this device report it', 'both'],
 ['Checking for an update', 'both'], ['The clock is held at Wednesday 23 December 2026, 10 in the morning, so that the sample weeks stay recent', 'this file']]

LAYOUT = [
 ['Phone', 'under 600 wide', 'One column, 16 px at each side, the bar at the bottom. The base every other size grows from.'],
 ['Foldable, open', '600 to 839', 'The same pieces with room: two columns of cards, wider rows. Side space 4% of the width, 20 to 40 px.'],
 ['Foldable, half open', 'held like a book, or stood on a table', 'Nothing crosses the hinge: the picture on one half, the work on the other.'],
 ['Tablet', '840 and over', 'Laid out a little smaller than the glass and shown up to 1.3 times larger, so text and touch grow together.'],
 ['Windows', 'its own frame', 'A side rail (256 px, or 76 folded), every page starting and ending on the same two lines, 1240 px of content at most (1440 on a very wide screen). From 1000 px a lesson has its photograph on one side.'],
]

MOTION = [
 ['Press', '150 to 200 ms', 'A tap answers at once: a small change of colour or a press of the button.'], ['Page', 'up to 250 ms on a phone, none on a computer', 'A soft cross-fade that keeps the old page until the new one is drawn.'],
 ['The door', 'about 1.3 s, once a day on Calm', 'The real leaves swing open and the page being entered is what is seen between them. A tap skips it.'], ['Pictures that teach', 'as long as the idea needs', 'Moves only to explain. Always has a still form with the same meaning.'],
 ['Off', 'nothing moves', 'For anyone who asks for it, in the app or on the device. Nothing may be understood only by movement.']]

FILES = [['01-foundation.css', 'Colours, type, spacing, buttons, cards'], ['02-ages-and-controls.css', 'What changes with age'], ['08-large.css', 'Foldables and tablets'], ['18-house.css', 'The house: wood, ivory, the door, the home page, the bars'], ['19-teen.css', 'Ages 12 to 18'], ['20-grown.css', 'The grown-up pages'], ['21-lesson.css', 'Inside a lesson'], ['22-lab.css', 'The Lab'], ['17-workbook.css', 'The workbook and pens'], ['23-charts.css', 'Every chart'], ['24-frame.css', 'The Windows frame'], ['25-text-size.css', 'Larger text']]

# every page worth looking at: [group, [[route, name, who it is for]]]. "" keeps the present child.
SCREENS = [
 ['First opening', [['welcome', 'The door and the promise', 'new']]],
 ['A child’s day', [['home', 'Home, age 3', 'safa'], ['home', 'Home, age 6', 'yusuf'], ['home', 'Home, age 9', 'maryam'], ['home', 'Home, age 13', 'bilal'], ['home', 'Home, age 16', 'huda'], ['who', 'Who is learning?', ''], ['rest', 'Time for a rest', 'maryam']]],
 ['Subjects', [['rooms', 'All subjects, age 6', 'yusuf'], ['rooms', 'All subjects, age 9', 'maryam'], ['rooms', 'All subjects, age 16', 'huda'], ['room/math', 'Maths', 'maryam'], ['room/science', 'Science', 'maryam'], ['room/deen', 'Living Islam', 'maryam'], ['room/arabic', 'Arabic', 'yusuf'], ['room/english', 'English', 'huda'], ['room/engineering', 'Engineering', 'bilal'], ['room/world', 'Our World', 'bilal']]],
 ['Lessons', [['nursery/1', 'Playing together, age 3', 'safa'], ['lesson/m.count10', 'Counting to ten, age 6', 'yusuf'], ['lesson/a.l1', 'First Arabic letters, age 6', 'yusuf'], ['lesson/m.subCol', 'Subtracting in columns, age 9', 'maryam'], ['lesson/d.wudu', 'Wuḍūʾ, age 9', 'maryam'], ['lesson/s7.stars.p2', 'Science, age 13', 'bilal'], ['lesson/k8.debug', 'Computing, age 13', 'bilal'], ['lesson/x10b.blood', 'Biology, age 16', 'huda'], ['lesson/m10.formula', 'Maths, age 16', 'huda']]],
 ['The Qurʾān', [['quran', 'The Qurʾān room', 'maryam'], ['mushaf/1', 'Opening the Muṣḥaf', 'maryam'], ['mushaf/302', 'Reading in the Muṣḥaf', 'huda'], ['mushaf/604', 'Last page of the Muṣḥaf', 'yusuf'], ['hifz', 'Memorising today', 'maryam'], ['surah/112', 'Reading a sūrah', 'maryam'], ['surah/112', 'Reading a sūrah, age 16', 'huda']]],
 ['Remembering', [['keys', 'My keys, age 6', 'yusuf'], ['keys', 'My keys, age 9', 'maryam'], ['keys', 'The record, age 16', 'huda'], ['sky', 'The sky of what is known', 'maryam'], ['map/m.subCol', 'How the lessons join', 'maryam']]],
 ['Workbook and paper', [['book', 'My workbook', 'maryam'], ['book/m.subCol/own0', 'A page being written on', 'maryam'], ['sheets', 'Printed sheets', 'maryam']]],
 ['The Lab', [['lab', 'The Lab', 'maryam'], ['lab/pendulum', 'An experiment, with its notebook', 'maryam'], ['cabinet', 'The cabinet of real things', 'maryam'], ['look/moon', 'Looking closely', 'maryam']]],
 ['Ages 12 to 18', [['study', 'Study', 'huda'], ['write', 'Essays', 'huda'], ['write/0', 'Writing an essay', 'huda'], ['flash', 'Flashcards', 'huda'], ['paper/math', 'A timed paper', 'huda'], ['mathexam', 'Mathematics exam papers', 'huda'], ['exam/math/4', 'A year exam', 'maryam']]],
 ['Grown-ups', [['parent', 'Family', ''], ['parent/kid2/today', 'One child: today', ''], ['parent/kid2/plan', 'The plan', ''], ['parent/kid2/log', 'Progress', ''], ['parent/kid4/log', 'Progress, age 16', ''], ['parent/kid2/make', 'Things to print', ''], ['parent/kid2/hear', 'Hearing the Qurʾān', ''], ['parent/kid2/rooms', 'Subjects', ''], ['parent/kid2/talk', 'Things to talk about', ''], ['parent/kid2/set', 'A child’s settings', ''], ['parent/week', 'The teaching week', ''], ['parent/books', 'Your own courses', ''], ['parent/media', 'Photos and videos', ''], ['parent/voices', 'Your voice', ''], ['parent/add', 'Add a child', ''], ['parent/me', 'Your profile', '']]],
 ['Settings and facts', [['parent/settings', 'Settings', ''], ['parent/updates', 'Updates', ''], ['parent/about', 'How Miftāḥ teaches', ''], ['parent/offline', 'Without the internet', ''], ['parent/years/5', 'What each year covers', ''], ['parent/privacy', 'Privacy', '']]],
 ['Windows only', [['desk/print', 'Print Studio', ''], ['desk/link', 'Phone and computer', ''], ['desk/pc', 'This computer', '']]],
]

# [id, name, width, height, kind, posture]. Android sizes are in dp, as the phone reports them.
DEVICES = [['small', 'Small phone', 360, 740, 'android', ''], ['phone', 'Phone', 390, 844, 'android', ''], ['cover', 'Foldable, closed', 344, 882, 'android', ''], ['fold', 'Foldable, open', 674, 841, 'android', ''], ['foldbook', 'Half open, like a book', 841, 674, 'android', 'book'], ['foldtable', 'Half open, on a table', 674, 841, 'android', 'table'],
 ['tablet', 'Tablet', 800, 1280, 'android', ''], ['tabletside', 'Tablet on its side', 1280, 800, 'android', ''], ['laptop', 'Windows laptop', 1366, 768, 'windows', ''], ['desktop', 'Windows desktop', 1600, 950, 'windows', '']]
