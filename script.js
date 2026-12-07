(function() {
    'use strict';

    // DOM Elements
    const screens = {
        start: document.getElementById('startScreen'),
        quiz: document.getElementById('quizScreen'),
        results: document.getElementById('resultsScreen')
    };

    const startElements = {
        categorySelect: document.getElementById('categorySelect'),
        difficultySelect: document.getElementById('difficultySelect'),
        questionCount: document.getElementById('questionCount'),
        timerToggle: document.getElementById('timerToggle'),
        startBtn: document.getElementById('startBtn'),
        scoresList: document.getElementById('scoresList')
    };

    const quizElements = {
        questionCounter: document.getElementById('questionCounter'),
        progressFill: document.getElementById('progressFill'),
        scoreDisplay: document.getElementById('scoreDisplay'),
        streakDisplay: document.getElementById('streakDisplay'),
        timerDisplay: document.getElementById('timerDisplay'),
        timerRingProgress: document.getElementById('timerRingProgress'),
        timerContainer: document.getElementById('timerContainer'),
        categoryBadge: document.getElementById('categoryBadge'),
        questionText: document.getElementById('questionText'),
        answersGrid: document.getElementById('answersGrid'),
        feedbackOverlay: document.getElementById('feedbackOverlay'),
        feedbackIcon: document.getElementById('feedbackIcon'),
        feedbackTitle: document.getElementById('feedbackTitle'),
        feedbackExplanation: document.getElementById('feedbackExplanation'),
        nextBtn: document.getElementById('nextBtn')
    };

    const resultsElements = {
        resultsIcon: document.getElementById('resultsIcon'),
        resultsTitle: document.getElementById('resultsTitle'),
        resultsSubtitle: document.getElementById('resultsSubtitle'),
        finalScore: document.getElementById('finalScore'),
        accuracy: document.getElementById('accuracy'),
        bestStreak: document.getElementById('bestStreak'),
        avgTime: document.getElementById('avgTime'),
        resultsBreakdown: document.getElementById('resultsBreakdown'),
        playAgainBtn: document.getElementById('playAgainBtn'),
        homeBtn: document.getElementById('homeBtn')
    };

    // Quiz State
    let state = {
        questions: [],
        currentQuestion: 0,
        score: 0,
        streak: 0,
        bestStreak: 0,
        answers: [],
        startTime: null,
        questionStartTime: null,
        timer: null,
        timerDuration: 15,
        timerEnabled: true,
        settings: {
            category: 'mixed',
            difficulty: 'medium',
            count: 10
        }
    };

    // Category mapping for Open Trivia DB
    const categoryMap = {
        general: 9,
        science: 17,
        history: 23,
        geography: 22,
        sports: 21,
        entertainment: 11,
        technology: 18,
        mixed: null
    };

    const categoryNames = {
        9: 'General Knowledge',
        17: 'Science & Nature',
        23: 'History',
        22: 'Geography',
        21: 'Sports',
        11: 'Entertainment',
        18: 'Technology',
        mixed: 'Mixed'
    };

    // Utility Functions
    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function decodeHtml(html) {
        const txt = document.createElement('textarea');
        txt.innerHTML = html;
        return txt.value;
    }

    function showScreen(screenName) {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        screens[screenName].classList.add('active');
    }

    function formatTime(seconds) {
        return `${seconds.toFixed(1)}s`;
    }

    // High Scores
    function loadHighScores() {
        try {
            return JSON.parse(localStorage.getItem('quizHighScores') || '[]');
        } catch {
            return [];
        }
    }

    function saveHighScore(scoreData) {
        try {
            const scores = loadHighScores();
            scores.push(scoreData);
            scores.sort((a, b) => b.score - a.score);
            scores.splice(10);
            localStorage.setItem('quizHighScores', JSON.stringify(scores));
            renderHighScores();
        } catch (e) {
            console.warn('Could not save high score');
        }
    }

    function renderHighScores() {
        const scores = loadHighScores();
        startElements.scoresList.innerHTML = scores.slice(0, 5).map((s, i) => `
            <div class="score-item">
                <span class="score-rank">${i + 1}</span>
                <span class="score-name">${s.name || 'Anonymous'}</span>
                <span class="score-value">${s.score}</span>
            </div>
        `).join('');
    }

    // Fetch Questions
    async function fetchQuestions(category, difficulty, count) {
        const catId = categoryMap[category];
        let url = `https://opentdb.com/api.php?amount=${count}&type=multiple`;

        if (catId) url += `&category=${catId}`;
        if (difficulty !== 'mixed') url += `&difficulty=${difficulty}`;

        try {
            const response = await fetch(url);
            const data = await response.json();

            if (data.response_code !== 0) {
                throw new Error('API error: ' + data.response_code);
            }

            return data.results.map(q => ({
                question: decodeHtml(q.question),
                correct: decodeHtml(q.correct_answer),
                incorrect: q.incorrect_answers.map(decodeHtml),
                category: decodeHtml(q.category),
                difficulty: q.difficulty
            }));
        } catch (error) {
            console.error('Fetch error:', error);
            return getFallbackQuestions(category, difficulty, count);
        }
    }

    function getFallbackQuestions(category, difficulty, count) {
        const allQuestions = [
            {
                question: "What is the capital of Japan?",
                correct: "Tokyo",
                incorrect: ["Kyoto", "Osaka", "Yokohama"],
                category: "Geography",
                difficulty: "easy"
            },
            {
                question: "Which planet is known as the Red Planet?",
                correct: "Mars",
                incorrect: ["Venus", "Jupiter", "Saturn"],
                category: "Science",
                difficulty: "easy"
            },
            {
                question: "What is the largest mammal in the world?",
                correct: "Blue Whale",
                incorrect: ["African Elephant", "Giraffe", "Hippopotamus"],
                category: "Science",
                difficulty: "easy"
            },
            {
                question: "Who wrote 'Romeo and Juliet'?",
                correct: "William Shakespeare",
                incorrect: ["Charles Dickens", "Jane Austen", "Mark Twain"],
                category: "Entertainment",
                difficulty: "easy"
            },
            {
                question: "What is the chemical symbol for gold?",
                correct: "Au",
                incorrect: ["Ag", "Fe", "Go"],
                category: "Science",
                difficulty: "medium"
            },
            {
                question: "In which year did World War II end?",
                correct: "1945",
                incorrect: ["1943", "1944", "1946"],
                category: "History",
                difficulty: "medium"
            },
            {
                question: "What is the smallest country in the world?",
                correct: "Vatican City",
                incorrect: ["Monaco", "San Marino", "Liechtenstein"],
                category: "Geography",
                difficulty: "medium"
            },
            {
                question: "Which programming language was created by Guido van Rossum?",
                correct: "Python",
                incorrect: ["Java", "C++", "JavaScript"],
                category: "Technology",
                difficulty: "medium"
            },
            {
                question: "What is the hardest natural substance on Earth?",
                correct: "Diamond",
                incorrect: ["Platinum", "Gold", "Quartz"],
                category: "Science",
                difficulty: "medium"
            },
            {
                question: "Who painted the Mona Lisa?",
                correct: "Leonardo da Vinci",
                incorrect: ["Michelangelo", "Raphael", "Donatello"],
                category: "Entertainment",
                difficulty: "easy"
            },
            {
                question: "What is the speed of light in vacuum?",
                correct: "299,792,458 m/s",
                incorrect: ["150,000,000 m/s", "300,000,000 m/s", "299,792,458 km/s"],
                category: "Science",
                difficulty: "hard"
            },
            {
                question: "Which element has the atomic number 79?",
                correct: "Gold",
                incorrect: ["Silver", "Platinum", "Mercury"],
                category: "Science",
                difficulty: "hard"
            },
            {
                question: "In what year was the first iPhone released?",
                correct: "2007",
                incorrect: ["2005", "2006", "2008"],
                category: "Technology",
                difficulty: "medium"
            },
            {
                question: "What is the capital of Australia?",
                correct: "Canberra",
                incorrect: ["Sydney", "Melbourne", "Brisbane"],
                category: "Geography",
                difficulty: "medium"
            },
            {
                question: "Who developed the theory of relativity?",
                correct: "Albert Einstein",
                incorrect: ["Isaac Newton", "Nikola Tesla", "Stephen Hawking"],
                category: "Science",
                difficulty: "easy"
            },
            {
                question: "What is the largest ocean on Earth?",
                correct: "Pacific Ocean",
                incorrect: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean"],
                category: "Geography",
                difficulty: "easy"
            },
            {
                question: "Which sport uses a shuttlecock?",
                correct: "Badminton",
                incorrect: ["Tennis", "Squash", "Table Tennis"],
                category: "Sports",
                difficulty: "easy"
            },
            {
                question: "What does HTTP stand for?",
                correct: "HyperText Transfer Protocol",
                incorrect: ["High Transfer Text Protocol", "HyperText Transmission Protocol", "High Text Transfer Protocol"],
                category: "Technology",
                difficulty: "medium"
            },
            {
                question: "Who was the first person to walk on the Moon?",
                correct: "Neil Armstrong",
                incorrect: ["Buzz Aldrin", "Yuri Gagarin", "Michael Collins"],
                category: "History",
                difficulty: "easy"
            },
            {
                question: "What is the currency of Japan?",
                correct: "Yen",
                incorrect: ["Won", "Yuan", "Dollar"],
                category: "Geography",
                difficulty: "easy"
            }
        ];

        let filtered = allQuestions;
        if (category !== 'mixed') {
            const catName = categoryNames[categoryMap[category]];
            filtered = filtered.filter(q => q.category.toLowerCase().includes(catName.toLowerCase().split(' ')[0]));
        }
        if (difficulty !== 'mixed') {
            filtered = filtered.filter(q => q.difficulty === difficulty);
        }

        const shuffled = shuffleArray(filtered);
        return shuffled.slice(0, count).map(q => ({
            ...q,
            category: q.category,
            difficulty: q.difficulty
        }));
    }

    // Timer
    function startTimer() {
        if (!state.timerEnabled) {
            quizElements.timerContainer.style.display = 'none';
            return;
        }

        quizElements.timerContainer.style.display = 'flex';
        state.questionStartTime = Date.now();
        const circumference = 2 * Math.PI * 28;

        quizElements.timerRingProgress.style.strokeDasharray = circumference;
        quizElements.timerRingProgress.style.strokeDashoffset = 0;
        quizElements.timerRingProgress.classList.remove('warning', 'danger');

        let timeLeft = state.timerDuration;
        quizElements.timerDisplay.textContent = timeLeft;

        state.timer = setInterval(() => {
            timeLeft--;
            quizElements.timerDisplay.textContent = timeLeft;

            const progress = (state.timerDuration - timeLeft) / state.timerDuration;
            quizElements.timerRingProgress.style.strokeDashoffset = circumference * progress;

            if (timeLeft <= 5) {
                quizElements.timerRingProgress.classList.add('danger');
                quizElements.timerRingProgress.classList.remove('warning');
            } else if (timeLeft <= 10) {
                quizElements.timerRingProgress.classList.add('warning');
            }

            if (timeLeft <= 0) {
                clearInterval(state.timer);
                handleTimeout();
            }
        }, 1000);
    }

    function stopTimer() {
        if (state.timer) {
            clearInterval(state.timer);
            state.timer = null;
        }
    }

    function handleTimeout() {
        const question = state.questions[state.currentQuestion];
        const timeTaken = (Date.now() - state.questionStartTime) / 1000;

        state.answers.push({
            question: question.question,
            correct: question.correct,
            selected: null,
            isCorrect: false,
            timeTaken
        });

        showFeedback(false, question.correct, question.explanation || '', true);
    }

    // Quiz Flow
    async function startQuiz() {
        state.settings = {
            category: startElements.categorySelect.value,
            difficulty: startElements.difficultySelect.value,
            count: parseInt(startElements.questionCount.value)
        };
        state.timerEnabled = startElements.timerToggle.checked;

        startElements.startBtn.disabled = true;
        startElements.startBtn.querySelector('span').textContent = 'Loading...';

        state.questions = await fetchQuestions(
            state.settings.category,
            state.settings.difficulty,
            state.settings.count
        );

        if (state.questions.length === 0) {
            alert('Failed to load questions. Please try again.');
            startElements.startBtn.disabled = false;
            startElements.startBtn.querySelector('span').textContent = 'Start Quiz';
            return;
        }

        state.currentQuestion = 0;
        state.score = 0;
        state.streak = 0;
        state.bestStreak = 0;
        state.answers = [];
        state.startTime = Date.now();

        updateScoreDisplay();
        showScreen('quiz');
        loadQuestion();

        startElements.startBtn.disabled = false;
        startElements.startBtn.querySelector('span').textContent = 'Start Quiz';
    }

    function loadQuestion() {
        const question = state.questions[state.currentQuestion];

        quizElements.questionCounter.textContent = `Question ${state.currentQuestion + 1} of ${state.questions.length}`;
        quizElements.progressFill.style.width = `${((state.currentQuestion) / state.questions.length) * 100}%`;

        quizElements.categoryBadge.textContent = question.category;
        quizElements.questionText.textContent = question.question;

        const allAnswers = shuffleArray([question.correct, ...question.incorrect]);
        quizElements.answersGrid.innerHTML = allAnswers.map((answer, index) => `
            <button class="answer-btn" data-index="${index}" data-answer="${answer.replace(/"/g, '&quot;')}">
                <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
                <span>${answer}</span>
            </button>
        `).join('');

        quizElements.answersGrid.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', () => selectAnswer(btn));
        });

        quizElements.feedbackOverlay.classList.remove('active');
        startTimer();
    }

    function selectAnswer(button) {
        if (button.classList.contains('disabled')) return;

        stopTimer();

        const question = state.questions[state.currentQuestion];
        const selectedAnswer = button.dataset.answer;
        const isCorrect = selectedAnswer === question.correct;
        const timeTaken = (Date.now() - state.questionStartTime) / 1000;

        quizElements.answersGrid.querySelectorAll('.answer-btn').forEach(btn => {
            btn.classList.add('disabled');
            if (btn.dataset.answer === question.correct) {
                btn.classList.add('correct');
            } else if (btn === button) {
                btn.classList.add('incorrect');
            }
        });

        if (isCorrect) {
            state.score += 10 + Math.floor(state.streak * 2);
            state.streak++;
            state.bestStreak = Math.max(state.bestStreak, state.streak);
        } else {
            state.streak = 0;
        }

        state.answers.push({
            question: question.question,
            correct: question.correct,
            selected: selectedAnswer,
            isCorrect,
            timeTaken
        });

        updateScoreDisplay();
        showFeedback(isCorrect, question.correct, '', false);
    }

    function showFeedback(isCorrect, correctAnswer, explanation, timedOut) {
        quizElements.feedbackIcon.textContent = isCorrect ? '✓' : timedOut ? '⏱' : '✗';
        quizElements.feedbackIcon.className = 'feedback-icon ' + (isCorrect ? 'correct' : 'incorrect');

        if (timedOut) {
            quizElements.feedbackTitle.textContent = 'Time\'s Up!';
            quizElements.feedbackTitle.className = 'feedback-title incorrect';
            quizElements.feedbackExplanation.textContent = `The correct answer was: ${correctAnswer}`;
        } else if (isCorrect) {
            quizElements.feedbackTitle.textContent = 'Correct!';
            quizElements.feedbackTitle.className = 'feedback-title correct';
            quizElements.feedbackExplanation.textContent = explanation || 'Well done!';
        } else {
            quizElements.feedbackTitle.textContent = 'Incorrect';
            quizElements.feedbackTitle.className = 'feedback-title incorrect';
            quizElements.feedbackExplanation.textContent = `The correct answer was: ${correctAnswer}`;
        }

        quizElements.nextBtn.textContent = state.currentQuestion < state.questions.length - 1 ? 'Next Question' : 'See Results';
        quizElements.feedbackOverlay.classList.add('active');
    }

    function nextQuestion() {
        state.currentQuestion++;

        if (state.currentQuestion < state.questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }

    function updateScoreDisplay() {
        quizElements.scoreDisplay.textContent = state.score;
        quizElements.streakDisplay.textContent = state.streak;
    }

    function showResults() {
        const totalTime = (Date.now() - state.startTime) / 1000;
        const correctCount = state.answers.filter(a => a.isCorrect).length;
        const accuracy = state.questions.length > 0 ? Math.round((correctCount / state.questions.length) * 100) : 0;
        const avgTime = state.answers.length > 0 ?
            (state.answers.reduce((sum, a) => sum + a.timeTaken, 0) / state.answers.length).toFixed(1) : 0;

        resultsElements.finalScore.textContent = state.score;
        resultsElements.accuracy.textContent = `${accuracy}%`;
        resultsElements.bestStreak.textContent = state.bestStreak;
        resultsElements.avgTime.textContent = `${avgTime}s`;

        const messages = [
            { min: 90, icon: '🏆', title: 'Quiz Master!', subtitle: 'Incredible knowledge!' },
            { min: 70, icon: '🥇', title: 'Excellent!', subtitle: 'You really know your stuff!' },
            { min: 50, icon: '🥈', title: 'Great Job!', subtitle: 'Solid performance!' },
            { min: 30, icon: '🥉', title: 'Good Effort!', subtitle: 'Keep learning!' },
            { min: 0, icon: '📚', title: 'Keep Practicing!', subtitle: 'Every expert was once a beginner.' }
        ];

        const result = messages.find(m => accuracy >= m.min);
        resultsElements.resultsIcon.textContent = result.icon;
        resultsElements.resultsTitle.textContent = result.title;
        resultsElements.resultsSubtitle.textContent = result.subtitle;

        resultsElements.resultsBreakdown.innerHTML = state.answers.map((answer, index) => `
            <div class="breakdown-item">
                <span class="breakdown-question">Q${index + 1}. ${answer.question}</span>
                <div class="breakdown-result ${answer.isCorrect ? 'correct' : 'incorrect'}">
                    <span class="result-icon">${answer.isCorrect ? '✓' : '✗'}</span>
                    <span class="breakdown-time">${answer.timeTaken.toFixed(1)}s</span>
                </div>
            </div>
        `).join('');

        saveHighScore({
            score: state.score,
            accuracy,
            streak: state.bestStreak,
            date: new Date().toISOString(),
            category: state.settings.category,
            difficulty: state.settings.difficulty
        });

        showScreen('results');
    }

    // Event Listeners
    function init() {
        renderHighScores();

        startElements.startBtn.addEventListener('click', startQuiz);
        quizElements.nextBtn.addEventListener('click', nextQuestion);
        resultsElements.playAgainBtn.addEventListener('click', startQuiz);
        resultsElements.homeBtn.addEventListener('click', () => showScreen('start'));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && quizElements.feedbackOverlay.classList.contains('active')) {
                nextQuestion();
            }
            if (e.key >= '1' && e.key <= '4' && screens.quiz.classList.contains('active') &&
                !quizElements.feedbackOverlay.classList.contains('active')) {
                const index = parseInt(e.key) - 1;
                const buttons = quizElements.answersGrid.querySelectorAll('.answer-btn');
                if (buttons[index]) selectAnswer(buttons[index]);
            }
        });

        createParticles();
    }

    function createParticles() {
        const container = document.getElementById('particles');
        const count = window.innerWidth < 768 ? 15 : 30;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            const size = Math.random() * 3 + 1;
            const left = Math.random() * 100;
            const delay = Math.random() * 20;
            const duration = 15 + Math.random() * 15;

            particle.style.cssText = `
                width: ${size}px;
                height: ${size}px;
                left: ${left}%;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
                opacity: 0;
                background: var(--accent);
            `;

            container.appendChild(particle);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();