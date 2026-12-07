const FALLBACK_QUESTIONS = [
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "easy",
        question: "What is the capital city of Australia?",
        correct_answer: "Canberra",
        incorrect_answers: ["Sydney", "Melbourne", "Perth"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "easy",
        question: "What does CPU stand for?",
        correct_answer: "Central Processing Unit",
        incorrect_answers: ["Central Process Unit", "Computer Personal Unit", "Central Processor Unit"]
    },
    {
        category: "Entertainment: Film",
        type: "multiple",
        difficulty: "easy",
        question: "In which movie does Leonardo DiCaprio play Jack Dawson?",
        correct_answer: "Titanic",
        incorrect_answers: ["The Revenant", "Inception", "The Great Gatsby"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "easy",
        question: "Which is the largest ocean on Earth?",
        correct_answer: "Pacific Ocean",
        incorrect_answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "medium",
        question: "In which year did World War II end?",
        correct_answer: "1945",
        incorrect_answers: ["1944", "1946", "1943"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "medium",
        question: "What is the chemical symbol for gold?",
        correct_answer: "Au",
        incorrect_answers: ["Ag", "Go", "Gd"]
    },
    {
        category: "Entertainment: Video Games",
        type: "multiple",
        difficulty: "medium",
        question: "Which company developed Minecraft?",
        correct_answer: "Mojang Studios",
        incorrect_answers: ["Microsoft", "Valve", "Bethesda"]
    },
    {
        category: "Sports",
        type: "multiple",
        difficulty: "medium",
        question: "How many players are on a basketball team on the court at one time?",
        correct_answer: "5",
        incorrect_answers: ["6", "4", "7"]
    },
    {
        category: "Art",
        type: "multiple",
        difficulty: "hard",
        question: "Who painted 'The Starry Night'?",
        correct_answer: "Vincent van Gogh",
        incorrect_answers: ["Pablo Picasso", "Claude Monet", "Salvador Dalí"]
    },
    {
        category: "Science: Mathematics",
        type: "multiple",
        difficulty: "hard",
        question: "What is the value of π (pi) to 5 decimal places?",
        correct_answer: "3.14159",
        incorrect_answers: ["3.14158", "3.14160", "3.14150"]
    },
    {
        category: "Mythology",
        type: "multiple",
        difficulty: "medium",
        question: "Who is the Greek god of the sea?",
        correct_answer: "Poseidon",
        incorrect_answers: ["Zeus", "Hades", "Apollo"]
    },
    {
        category: "Entertainment: Music",
        type: "multiple",
        difficulty: "easy",
        question: "Which band performed 'Bohemian Rhapsody'?",
        correct_answer: "Queen",
        incorrect_answers: ["The Beatles", "Led Zeppelin", "Pink Floyd"]
    },
    {
        category: "Animals",
        type: "multiple",
        difficulty: "easy",
        question: "What is the fastest land animal?",
        correct_answer: "Cheetah",
        incorrect_answers: ["Lion", "Pronghorn", "Quarter Horse"]
    },
    {
        category: "Vehicles",
        type: "multiple",
        difficulty: "medium",
        question: "Which company produces the Mustang?",
        correct_answer: "Ford",
        incorrect_answers: ["Chevrolet", "Dodge", "Tesla"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "hard",
        question: "What does 'HTTP' stand for?",
        correct_answer: "HyperText Transfer Protocol",
        incorrect_answers: ["High Transfer Text Protocol", "HyperText Transmission Protocol", "High Text Transfer Protocol"]
    },
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "medium",
        question: "How many sides does a hexagon have?",
        correct_answer: "6",
        incorrect_answers: ["5", "7", "8"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "hard",
        question: "What is the capital of Mongolia?",
        correct_answer: "Ulaanbaatar",
        incorrect_answers: ["Astana", "Bishkek", "Dushanbe"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "hard",
        question: "The Magna Carta was signed in which year?",
        correct_answer: "1215",
        incorrect_answers: ["1210", "1220", "1205"]
    },
    {
        category: "Entertainment: Books",
        type: "multiple",
        difficulty: "medium",
        question: "Who wrote '1984'?",
        correct_answer: "George Orwell",
        incorrect_answers: ["Aldous Huxley", "Ray Bradbury", "Philip K. Dick"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "easy",
        question: "What planet is known as the Red Planet?",
        correct_answer: "Mars",
        incorrect_answers: ["Venus", "Jupiter", "Saturn"]
    },
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "easy",
        question: "What is the largest mammal in the world?",
        correct_answer: "Blue Whale",
        incorrect_answers: ["African Elephant", "Giraffe", "Hippopotamus"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "easy",
        question: "What does RAM stand for?",
        correct_answer: "Random Access Memory",
        incorrect_answers: ["Read Access Memory", "Random Allocation Memory", "Read Allocation Memory"]
    },
    {
        category: "Entertainment: Film",
        type: "multiple",
        difficulty: "medium",
        question: "Which movie won the first Academy Award for Best Picture?",
        correct_answer: "Wings",
        incorrect_answers: ["Sunrise", "The Jazz Singer", "Metropolis"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "medium",
        question: "Which country has the most islands in the world?",
        correct_answer: "Sweden",
        incorrect_answers: ["Norway", "Finland", "Canada"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "easy",
        question: "Who was the first President of the United States?",
        correct_answer: "George Washington",
        incorrect_answers: ["Thomas Jefferson", "John Adams", "Benjamin Franklin"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "medium",
        question: "What is the hardest natural substance on Earth?",
        correct_answer: "Diamond",
        incorrect_answers: ["Gold", "Iron", "Platinum"]
    },
    {
        category: "Entertainment: Video Games",
        type: "multiple",
        difficulty: "easy",
        question: "What is the name of Mario's brother?",
        correct_answer: "Luigi",
        incorrect_answers: ["Wario", "Waluigi", "Yoshi"]
    },
    {
        category: "Sports",
        type: "multiple",
        difficulty: "easy",
        question: "How long is a marathon?",
        correct_answer: "42.195 kilometers",
        incorrect_answers: ["40 kilometers", "45 kilometers", "38.5 kilometers"]
    },
    {
        category: "Art",
        type: "multiple",
        difficulty: "medium",
        question: "Which museum houses the Mona Lisa?",
        correct_answer: "Louvre Museum",
        incorrect_answers: ["Vatican Museums", "British Museum", "Metropolitan Museum of Art"]
    },
    {
        category: "Science: Mathematics",
        type: "multiple",
        difficulty: "easy",
        question: "What is 12 × 12?",
        correct_answer: "144",
        incorrect_answers: ["134", "154", "124"]
    },
    {
        category: "Mythology",
        type: "multiple",
        difficulty: "easy",
        question: "Who is the Roman equivalent of Zeus?",
        correct_answer: "Jupiter",
        incorrect_answers: ["Mars", "Neptune", "Saturn"]
    },
    {
        category: "Entertainment: Music",
        type: "multiple",
        difficulty: "medium",
        question: "How many strings does a standard guitar have?",
        correct_answer: "6",
        incorrect_answers: ["4", "5", "7"]
    },
    {
        category: "Animals",
        type: "multiple",
        difficulty: "medium",
        question: "What is a group of lions called?",
        correct_answer: "A pride",
        incorrect_answers: ["A pack", "A herd", "A flock"]
    },
    {
        category: "Vehicles",
        type: "multiple",
        difficulty: "easy",
        question: "What does 'ABS' stand for in cars?",
        correct_answer: "Anti-lock Braking System",
        incorrect_answers: ["Automatic Braking System", "Advanced Brake System", "Auto Brake Support"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "medium",
        question: "Which programming language was created by Guido van Rossum?",
        correct_answer: "Python",
        incorrect_answers: ["Java", "C++", "JavaScript"]
    },
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "medium",
        question: "What is the smallest country in the world?",
        correct_answer: "Vatican City",
        incorrect_answers: ["Monaco", "San Marino", "Liechtenstein"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "easy",
        question: "Which river flows through Egypt?",
        correct_answer: "Nile",
        incorrect_answers: ["Amazon", "Mississippi", "Yangtze"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "medium",
        question: "The Berlin Wall fell in which year?",
        correct_answer: "1989",
        incorrect_answers: ["1987", "1991", "1985"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "hard",
        question: "What is the most abundant element in the universe?",
        correct_answer: "Hydrogen",
        incorrect_answers: ["Helium", "Oxygen", "Carbon"]
    },
    {
        category: "Entertainment: Video Games",
        type: "multiple",
        difficulty: "hard",
        question: "In what year was the first PlayStation released in Japan?",
        correct_answer: "1994",
        incorrect_answers: ["1993", "1995", "1996"]
    },
    {
        category: "Sports",
        type: "multiple",
        difficulty: "hard",
        question: "Which country has won the most FIFA World Cups?",
        correct_answer: "Brazil",
        incorrect_answers: ["Germany", "Italy", "Argentina"]
    },
    {
        category: "Art",
        type: "multiple",
        difficulty: "hard",
        question: "What artistic movement was Salvador Dalí associated with?",
        correct_answer: "Surrealism",
        incorrect_answers: ["Impressionism", "Cubism", "Expressionism"]
    },
    {
        category: "Science: Mathematics",
        type: "multiple",
        difficulty: "medium",
        question: "What is the square root of 144?",
        correct_answer: "12",
        incorrect_answers: ["10", "14", "16"]
    },
    {
        category: "Mythology",
        type: "multiple",
        difficulty: "hard",
        question: "Who is the Norse god of thunder?",
        correct_answer: "Thor",
        incorrect_answers: ["Odin", "Loki", "Freyr"]
    },
    {
        category: "Entertainment: Music",
        type: "multiple",
        difficulty: "hard",
        question: "Which composer wrote 'The Four Seasons'?",
        correct_answer: "Antonio Vivaldi",
        incorrect_answers: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven"]
    },
    {
        category: "Animals",
        type: "multiple",
        difficulty: "hard",
        question: "What is the only mammal capable of true flight?",
        correct_answer: "Bat",
        incorrect_answers: ["Flying Squirrel", "Colugo", "Sugar Glider"]
    },
    {
        category: "Vehicles",
        type: "multiple",
        difficulty: "medium",
        question: "Which company makes the Civic?",
        correct_answer: "Honda",
        incorrect_answers: ["Toyota", "Nissan", "Mazda"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "medium",
        question: "What does 'SQL' stand for?",
        correct_answer: "Structured Query Language",
        incorrect_answers: ["Simple Query Language", "Standard Query Language", "System Query Language"]
    },
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "hard",
        question: "What is the capital of Kazakhstan?",
        correct_answer: "Astana",
        incorrect_answers: ["Almaty", "Bishkek", "Tashkent"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "medium",
        question: "Mount Everest is located in which mountain range?",
        correct_answer: "Himalayas",
        incorrect_answers: ["Andes", "Rockies", "Alps"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "hard",
        question: "Who was the first Emperor of Rome?",
        correct_answer: "Augustus",
        incorrect_answers: ["Julius Caesar", "Nero", "Caligula"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "medium",
        question: "What gas makes up about 78% of Earth's atmosphere?",
        correct_answer: "Nitrogen",
        incorrect_answers: ["Oxygen", "Carbon Dioxide", "Argon"]
    },
    {
        category: "Entertainment: Video Games",
        type: "multiple",
        difficulty: "medium",
        question: "What is the best-selling video game of all time?",
        correct_answer: "Minecraft",
        incorrect_answers: ["Tetris", "Grand Theft Auto V", "Wii Sports"]
    },
    {
        category: "Sports",
        type: "multiple",
        difficulty: "medium",
        question: "In which sport would you perform a slam dunk?",
        correct_answer: "Basketball",
        incorrect_answers: ["Volleyball", "Tennis", "Football"]
    },
    {
        category: "Art",
        type: "multiple",
        difficulty: "easy",
        question: "What are the three primary colors?",
        correct_answer: "Red, Blue, Yellow",
        incorrect_answers: ["Red, Green, Blue", "Cyan, Magenta, Yellow", "Orange, Purple, Green"]
    },
    {
        category: "Science: Mathematics",
        type: "multiple",
        difficulty: "hard",
        question: "What is the value of e (Euler's number) to 5 decimal places?",
        correct_answer: "2.71828",
        incorrect_answers: ["2.71827", "2.71829", "2.71830"]
    },
    {
        category: "Mythology",
        type: "multiple",
        difficulty: "medium",
        question: "What is the name of Thor's hammer?",
        correct_answer: "Mjölnir",
        incorrect_answers: ["Gungnir", "Stormbreaker", "Leviathan"]
    },
    {
        category: "Entertainment: Music",
        type: "multiple",
        difficulty: "medium",
        question: "Which artist released the album 'Thriller'?",
        correct_answer: "Michael Jackson",
        incorrect_answers: ["Prince", "Madonna", "Whitney Houston"]
    },
    {
        category: "Animals",
        type: "multiple",
        difficulty: "easy",
        question: "How many legs does a spider have?",
        correct_answer: "8",
        incorrect_answers: ["6", "10", "4"]
    },
    {
        category: "Vehicles",
        type: "multiple",
        difficulty: "hard",
        question: "What was the first car to break the sound barrier?",
        correct_answer: "ThrustSSC",
        incorrect_answers: ["Bloodhound SSC", "Blue Flame", "Spirit of America"]
    },
    {
        category: "Science: Computers",
        type: "multiple",
        difficulty: "easy",
        question: "What does 'HTML' stand for?",
        correct_answer: "HyperText Markup Language",
        incorrect_answers: ["High Text Markup Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"]
    },
    {
        category: "General Knowledge",
        type: "multiple",
        difficulty: "medium",
        question: "How many time zones does Russia have?",
        correct_answer: "11",
        incorrect_answers: ["9", "12", "10"]
    },
    {
        category: "Geography",
        type: "multiple",
        difficulty: "hard",
        question: "What is the driest place on Earth?",
        correct_answer: "Atacama Desert",
        incorrect_answers: ["Sahara Desert", "Death Valley", "Gobi Desert"]
    },
    {
        category: "History",
        type: "multiple",
        difficulty: "medium",
        question: "The Titanic sank in which year?",
        correct_answer: "1912",
        incorrect_answers: ["1910", "1914", "1908"]
    },
    {
        category: "Science & Nature",
        type: "multiple",
        difficulty: "easy",
        question: "What is the closest planet to the Sun?",
        correct_answer: "Mercury",
        incorrect_answers: ["Venus", "Earth", "Mars"]
    },
    {
        category: "Entertainment: Video Games",
        type: "multiple",
        difficulty: "easy",
        question: "What color is Pac-Man?",
        correct_answer: "Yellow",
        incorrect_answers: ["Red", "Blue", "Green"]
    },
    {
        category: "Sports",
        type: "multiple",
        difficulty: "easy",
        question: "How many holes are played in a standard round of golf?",
        correct_answer: "18",
        incorrect_answers: ["9", "27", "36"]
    }
];

const SEEN_QUESTIONS_KEY = 'quizMasterSeenQuestions';
const MAX_SEEN_HISTORY = 200;

function decodeHtml(html) {
    // First decode URL encoding (from API with encode=url3986)
    let decoded = decodeURIComponent(html);
    // Then decode HTML entities
    const txt = document.createElement('textarea');
    txt.innerHTML = decoded;
    return txt.value;
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function getSeenQuestions() {
    try {
        const stored = localStorage.getItem(SEEN_QUESTIONS_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

function addSeenQuestion(questionId) {
    try {
        const seen = getSeenQuestions();
        seen.unshift(questionId);
        if (seen.length > MAX_SEEN_HISTORY) seen.length = MAX_SEEN_HISTORY;
        localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(seen));
    } catch (e) {
        console.warn('Could not save seen questions:', e);
    }
}

function generateQuestionId(q) {
    return `${q.category}|${q.question}`.toLowerCase().replace(/[^a-z0-9|]/g, '').slice(0, 100);
}

function prepareQuestion(raw) {
    const answers = shuffleArray([
        { text: decodeHtml(raw.correct_answer), correct: true },
        ...raw.incorrect_answers.map(ans => ({ text: decodeHtml(ans), correct: false }))
    ]);

    return {
        id: generateQuestionId(raw),
        category: decodeHtml(raw.category),
        difficulty: raw.difficulty,
        question: decodeHtml(raw.question),
        answers
    };
}

function deduplicateQuestions(questions) {
    const seen = new Set();
    return questions.filter(q => {
        const id = q.id || generateQuestionId(q);
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
    });
}

function filterUnseenQuestions(questions) {
    const seen = new Set(getSeenQuestions());
    return questions.filter(q => !seen.has(q.id));
}

function markQuestionsAsSeen(questions) {
    questions.forEach(q => addSeenQuestion(q.id));
}

function clearSeenHistory() {
    localStorage.removeItem(SEEN_QUESTIONS_KEY);
}