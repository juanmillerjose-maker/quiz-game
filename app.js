const API_BASE = 'https://opentdb.com/api.php';

const state = {
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    startTime: 0,
    timer: null,
    timerDuration: 0,
    answered: false,
    settings: {
        category: '',
        difficulty: '',
        amount: 10,
        timer: 30
    }
};

const elements = {
    screens: {
        start: document.getElementById('start-screen'),
        quiz: document.getElementById('quiz-screen'),
        results: document.getElementById('results-screen')
    },
    startBtn: document.getElementById('start-btn'),
    playAgainBtn: document.getElementById('play-again-btn'),
    homeBtn: document.getElementById('home-btn'),
    nextBtn: document.getElementById('next-btn'),
    category: document.getElementById('category'),
    difficulty: document.getElementById('difficulty'),
    questionCount: document.getElementById('question-count'),
    timerSelect: document.getElementById('timer'),
    highScoreDisplay: document.getElementById('high-score-display'),
    clearHistoryBtn: document.getElementById('clear-history-btn'),
    questionCounter: document.getElementById('question-counter'),
    scoreDisplay: document.getElementById('score-display'),
    progressFill: document.getElementById('progress-fill'),
    categoryBadge: document.getElementById('category-badge'),
    difficultyBadge: document.getElementById('difficulty-badge'),
    questionText: document.getElementById('question-text'),
    answersContainer: document.getElementById('answers-container'),
    timerContainer: document.getElementById('timer-container'),
    timerRing: document.getElementById('timer-ring'),
    timerText: document.getElementById('timer-text'),
    finalScore: document.getElementById('final-score'),
    resultsTitle: document.getElementById('results-title'),
    resultsMessage: document.getElementById('results-message'),
    correctCount: document.getElementById('correct-count'),
    wrongCount: document.getElementById('wrong-count'),
    accuracy: document.getElementById('accuracy'),
    timeTaken: document.getElementById('time-taken')
};

function showScreen(screenName) {
    Object.values(elements.screens).forEach(screen => screen.classList.remove('active'));
    elements.screens[screenName].classList.add('active');
}

function loadHighScore() {
    const saved = localStorage.getItem('quizMasterHighScore');
    return saved ? parseInt(saved, 10) : 0;
}

function saveHighScore(score) {
    const current = loadHighScore();
    if (score > current) {
        localStorage.setItem('quizMasterHighScore', score.toString());
        return score;
    }
    return current;
}

function updateHighScoreDisplay() {
    elements.highScoreDisplay.textContent = loadHighScore();
}

async function fetchQuestions(settings) {
    const params = new URLSearchParams({
        amount: Math.min(settings.amount * 2, 50).toString(),
        type: 'multiple',
        encode: 'url3986'
    });

    if (settings.category) params.append('category', settings.category);
    if (settings.difficulty) params.append('difficulty', settings.difficulty);

    let questions = [];

    try {
        const response = await fetch(`${API_BASE}?${params}`);
        const data = await response.json();

        if (data.response_code === 0 && data.results.length > 0) {
            questions = data.results.map(prepareQuestion);
            questions = deduplicateQuestions(questions);
            questions = filterUnseenQuestions(questions);
        }
    } catch (e) {
        console.warn('API fetch failed, using fallback questions:', e);
    }

    if (questions.length < settings.amount) {
        const fallback = shuffleArray(FALLBACK_QUESTIONS)
            .map(prepareQuestion)
            .filter(q => !questions.some(existing => existing.id === q.id));
        questions = [...questions, ...fallback];
    }

    questions = deduplicateQuestions(questions);
    questions = shuffleArray(questions).slice(0, settings.amount);

    markQuestionsAsSeen(questions);

    return questions;
}

function startQuiz() {
    const amount = parseInt(elements.questionCount.value, 10);
    const timer = parseInt(elements.timerSelect.value, 10);
    state.settings = {
        category: elements.category.value,
        difficulty: elements.difficulty.value,
        amount: isNaN(amount) ? 10 : amount,
        timer: isNaN(timer) ? 0 : timer
    };

    state.timerDuration = state.settings.timer;
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.wrongCount = 0;
    state.startTime = Date.now();
    state.answered = false;

    elements.startBtn.disabled = true;
    elements.startBtn.querySelector('span').textContent = 'Loading...';

    fetchQuestions(state.settings)
        .then(questions => {
            state.questions = questions;
            elements.startBtn.disabled = false;
            elements.startBtn.querySelector('span').textContent = 'Start Quiz';
            showScreen('quiz');
            loadQuestion();
        })
        .catch(err => {
            console.error('Failed to start quiz:', err);
            elements.startBtn.disabled = false;
            elements.startBtn.querySelector('span').textContent = 'Start Quiz';
            alert('Failed to load questions. Please check your connection and try again.');
        });
}

function loadQuestion() {
    state.answered = false;
    clearTimer();

    const q = state.questions[state.currentIndex];
    const progress = ((state.currentIndex + 1) / state.questions.length) * 100;

    elements.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${state.questions.length}`;
    elements.scoreDisplay.textContent = `Score: ${state.score}`;
    elements.progressFill.style.width = `${progress}%`;
    elements.categoryBadge.textContent = q.category;
    elements.difficultyBadge.textContent = q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1);
    elements.difficultyBadge.className = `difficulty-badge ${q.difficulty}`;
    elements.questionText.textContent = q.question;

    renderAnswers(q.answers);
    elements.nextBtn.classList.add('hidden');

    if (state.timerDuration > 0) {
        startTimer();
    } else {
        elements.timerContainer.classList.add('hidden');
    }
}

function renderAnswers(answers) {
    elements.answersContainer.innerHTML = '';

    answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.dataset.index = index;
        btn.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${answer.text}</span>
        `;
        btn.addEventListener('click', () => selectAnswer(index, answer.correct));
        elements.answersContainer.appendChild(btn);
    });
}

function selectAnswer(index, isCorrect) {
    if (state.answered) return;

    state.answered = true;
    clearTimer();

    const buttons = elements.answersContainer.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === index) {
            btn.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
        if (state.questions[state.currentIndex].answers[i].correct) {
            btn.classList.add('correct');
        }
    });

    if (isCorrect) {
        state.score += 10;
        state.correctCount++;
    } else {
        state.wrongCount++;
    }

    elements.scoreDisplay.textContent = `Score: ${state.score}`;

    if (state.currentIndex < state.questions.length - 1) {
        elements.nextBtn.classList.remove('hidden');
    } else {
        setTimeout(showResults, 1000);
    }
}

function nextQuestion() {
    state.currentIndex++;
    loadQuestion();
}

function startTimer() {
    elements.timerContainer.classList.remove('hidden');
    elements.timerRing.classList.remove('warning', 'danger');

    let timeLeft = state.timerDuration;
    const circumference = 2 * Math.PI * 28;
    elements.timerRing.style.strokeDasharray = circumference;
    elements.timerRing.style.strokeDashoffset = 0;
    elements.timerText.textContent = timeLeft;

    state.timer = setInterval(() => {
        timeLeft--;
        elements.timerText.textContent = timeLeft;

        const offset = circumference * (1 - timeLeft / state.timerDuration);
        elements.timerRing.style.strokeDashoffset = offset;

        elements.timerRing.classList.remove('warning', 'danger');
        if (timeLeft <= 5) {
            elements.timerRing.classList.add('danger');
        } else if (timeLeft <= 10) {
            elements.timerRing.classList.add('warning');
        }

        if (timeLeft <= 0) {
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    clearTimer();
    if (state.answered) return;

    state.answered = true;
    state.wrongCount++;

    const buttons = elements.answersContainer.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.classList.add('disabled');
        if (state.questions[state.currentIndex].answers[i].correct) {
            btn.classList.add('correct');
        }
    });

    if (state.currentIndex < state.questions.length - 1) {
        elements.nextBtn.classList.remove('hidden');
    } else {
        setTimeout(showResults, 1000);
    }
}

function clearTimer() {
    if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
    }
    elements.timerContainer.classList.add('hidden');
}

function showResults() {
    clearTimer();

    const timeTaken = Math.round((Date.now() - state.startTime) / 1000);
    const accuracy = state.questions.length > 0
        ? Math.round((state.correctCount / state.questions.length) * 100)
        : 0;

    const highScore = saveHighScore(state.score);

    elements.finalScore.textContent = state.score;
    elements.finalScore.nextElementSibling.textContent = `/${state.questions.length * 10}`;
    elements.correctCount.textContent = state.correctCount;
    elements.wrongCount.textContent = state.wrongCount;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.timeTaken.textContent = `${timeTaken}s`;
    elements.highScoreDisplay.textContent = highScore;

    if (accuracy === 100) {
        elements.resultsTitle.textContent = 'Perfect Score! 🎉';
        elements.resultsMessage.textContent = 'Incredible! You got every question right!';
    } else if (accuracy >= 80) {
        elements.resultsTitle.textContent = 'Excellent Work! 🌟';
        elements.resultsMessage.textContent = 'Great job! You really know your stuff.';
    } else if (accuracy >= 60) {
        elements.resultsTitle.textContent = 'Good Job! 👍';
        elements.resultsMessage.textContent = 'Solid performance. Keep learning!';
    } else if (accuracy >= 40) {
        elements.resultsTitle.textContent = 'Not Bad! 📚';
        elements.resultsMessage.textContent = 'Room for improvement. Try again!';
    } else {
        elements.resultsTitle.textContent = 'Keep Practicing! 💪';
        elements.resultsMessage.textContent = 'Don\'t give up! Every quiz makes you smarter.';
    }

    showScreen('results');
}

function resetToStart() {
    clearTimer();
    elements.category.value = '';
    elements.difficulty.value = '';
    elements.questionCount.value = '10';
    elements.timerSelect.value = '30';
    updateHighScoreDisplay();
    showScreen('start');
}

function init() {
    updateHighScoreDisplay();

    elements.startBtn.addEventListener('click', startQuiz);
    elements.playAgainBtn.addEventListener('click', startQuiz);
    elements.homeBtn.addEventListener('click', resetToStart);
    elements.nextBtn.addEventListener('click', nextQuestion);
    elements.clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Clear all seen question history? This will allow previously asked questions to appear again.')) {
            clearSeenHistory();
            alert('Question history cleared!');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (elements.screens.quiz.classList.contains('active') && !state.answered) {
            const index = e.key.toUpperCase().charCodeAt(0) - 65;
            if (index >= 0 && index < 4) {
                const btn = elements.answersContainer.querySelector(`[data-index="${index}"]`);
                if (btn) btn.click();
            }
        }
        if (e.key === 'Enter' && elements.screens.quiz.classList.contains('active') && state.answered && state.currentIndex < state.questions.length - 1) {
            nextQuestion();
        }
        if (e.key === 'Enter' && elements.screens.results.classList.contains('active')) {
            startQuiz();
        }
        if (e.key === 'Escape') {
            resetToStart();
        }
    });
}

document.addEventListener('DOMContentLoaded', init);