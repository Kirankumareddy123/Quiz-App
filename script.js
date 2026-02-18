let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let timer;
let timeLeft = 15;
let selectedAnswer = null;
let userAnswers = [];
let selectedSubject = '';

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showSubjectSelection() {
    showScreen('subjectScreen');
    const subjectGrid = document.getElementById('subjectGrid');
    subjectGrid.innerHTML = '';

    subjects.forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.onclick = () => startQuiz(subject.id);
        card.innerHTML = `
            <div class="subject-icon">${subject.icon}</div>
            <div class="subject-name">${subject.name}</div>
            <div class="subject-count">${questionBank[subject.id].length} Questions</div>
        `;
        subjectGrid.appendChild(card);
    });
}

function startQuiz(subjectId) {
    selectedSubject = subjectId;
    const subjectData = subjects.find(s => s.id === subjectId);
    
    // Shuffle and select 10 random questions
    const allQuestions = [...questionBank[subjectId]];
    questions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 10);
    
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    userAnswers = [];
    
    document.getElementById('subjectBadge').textContent = `${subjectData.icon} ${subjectData.name}`;
    showScreen('quizScreen');
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        return;
    }

    const question = questions[currentQuestion];
    selectedAnswer = null;
    timeLeft = 15;

    document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1}/${questions.length}`;
    document.getElementById('questionText').textContent = question.question;
    
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progressPercent + '%';

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(optionDiv);
    });

    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (currentQuestion === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
        submitBtn.disabled = true;
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
        nextBtn.disabled = true;
    }

    startTimer();
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.add('disabled'));
    options[index].classList.add('selected');

    clearInterval(timer);
    
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    if (currentQuestion === questions.length - 1) {
        submitBtn.disabled = false;
    } else {
        nextBtn.disabled = false;
    }
}

function checkAnswer() {
    const question = questions[currentQuestion];
    
    if (selectedAnswer === question.correct) {
        score += 10;
        correctAnswers++;
    }
}

function startTimer() {
    const timerElement = document.getElementById('timer');
    timerElement.textContent = timeLeft + 's';
    timerElement.classList.remove('warning');

    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft + 's';

        if (timeLeft <= 5) {
            timerElement.classList.add('warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            if (selectedAnswer === null) {
                checkAnswer();
            }
        }
    }, 1000);
}

function nextQuestion() {
    clearInterval(timer);
    
    userAnswers.push({
        question: questions[currentQuestion].question,
        options: questions[currentQuestion].options,
        userAnswer: selectedAnswer,
        correctAnswer: questions[currentQuestion].correct
    });
    
    currentQuestion++;
    loadQuestion();
}

function submitQuiz() {
    clearInterval(timer);
    
    userAnswers.push({
        question: questions[currentQuestion].question,
        options: questions[currentQuestion].options,
        userAnswer: selectedAnswer,
        correctAnswer: questions[currentQuestion].correct
    });
    
    // Calculate final score
    userAnswers.forEach(answer => {
        if (answer.userAnswer === answer.correctAnswer) {
            // Already counted in selectAnswer
        }
    });
    
    showResult();
}

function showResult() {
    clearInterval(timer);
    showScreen('resultScreen');

    const accuracy = Math.round((correctAnswers / questions.length) * 100);

    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctAnswers').textContent = `${correctAnswers}/${questions.length}`;
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Performance badge
    const badge = document.getElementById('performanceBadge');
    if (accuracy >= 80) {
        badge.className = 'performance-badge excellent';
        badge.textContent = '🏆 Excellent Performance!';
    } else if (accuracy >= 60) {
        badge.className = 'performance-badge good';
        badge.textContent = '🚀 Good Job!';
    } else if (accuracy >= 40) {
        badge.className = 'performance-badge average';
        badge.textContent = '💪 Keep Practicing!';
    } else {
        badge.className = 'performance-badge poor';
        badge.textContent = '📚 Need More Study!';
    }
    
    // Learning progress circle
    const circle = document.getElementById('progressCircle');
    const circumference = 2 * Math.PI * 65;
    const offset = circumference - (accuracy / 100) * circumference;
    
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
        animateProgress(0, accuracy);
    }, 100);
    
    // Learning message
    const message = document.getElementById('learningMessage');
    if (accuracy >= 80) {
        message.textContent = 'Outstanding! You have mastered this subject!';
    } else if (accuracy >= 60) {
        message.textContent = 'Great progress! A few more topics to review.';
    } else if (accuracy >= 40) {
        message.textContent = 'You\'re on the right track. Keep learning!';
    } else {
        message.textContent = 'Don\'t give up! Review the material and try again.';
    }
}

function animateProgress(start, end) {
    const duration = 1500;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (end - start) * progress);
        
        document.getElementById('progressText').textContent = current + '%';
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function showReview() {
    showScreen('reviewScreen');
    const reviewContainer = document.getElementById('reviewContainer');
    reviewContainer.innerHTML = '';
    
    userAnswers.forEach((answer, index) => {
        const isCorrect = answer.userAnswer === answer.correctAnswer;
        const item = document.createElement('div');
        item.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
        
        const statusBadge = `<span class="review-status ${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? '✔ Correct' : '✖ Wrong'}</span>`;
        
        let optionsHTML = '';
        answer.options.forEach((option, optIndex) => {
            let optionClass = 'review-option';
            if (optIndex === answer.correctAnswer) {
                optionClass += ' correct-answer';
            } else if (optIndex === answer.userAnswer && !isCorrect) {
                optionClass += ' wrong-answer';
            } else if (optIndex === answer.userAnswer && isCorrect) {
                optionClass += ' user-answer';
            }
            optionsHTML += `<div class="${optionClass}">${option}</div>`;
        });
        
        item.innerHTML = `
            ${statusBadge}
            <div class="review-question">Q${index + 1}. ${answer.question}</div>
            <div class="review-options">${optionsHTML}</div>
        `;
        
        reviewContainer.appendChild(item);
    });
}

function backToResult() {
    showScreen('resultScreen');
}

function saveScore() {
    const playerName = document.getElementById('playerName').value.trim();

    if (!playerName) {
        alert('Please enter your name!');
        return;
    }

    const leaderboard = getLeaderboard();
    const subjectData = subjects.find(s => s.id === selectedSubject);
    
    leaderboard.push({
        name: playerName,
        score: score,
        subject: subjectData.name,
        date: new Date().toISOString()
    });

    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));

    showLeaderboard();
}

function getLeaderboard() {
    const data = localStorage.getItem('quizLeaderboard');
    return data ? JSON.parse(data) : [];
}

function showLeaderboard() {
    showScreen('leaderboardScreen');
    const leaderboard = getLeaderboard();
    const leaderboardList = document.getElementById('leaderboardList');

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div class="empty-leaderboard">No scores yet. Be the first to play!</div>';
        return;
    }

    leaderboardList.innerHTML = '';
    leaderboard.slice(0, 10).forEach((entry, index) => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        
        if (index === 0) item.classList.add('top-1');
        else if (index === 1) item.classList.add('top-2');
        else if (index === 2) item.classList.add('top-3');

        const rank = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`;

        item.innerHTML = `
            <span class="leaderboard-rank">${rank}</span>
            <span class="leaderboard-name">${entry.name} <small style="opacity:0.7">(${entry.subject || 'General'})</small></span>
            <span class="leaderboard-score">${entry.score}</span>
        `;
        leaderboardList.appendChild(item);
    });
}

function restartQuiz() {
    document.getElementById('playerName').value = '';
    showSubjectSelection();
}

function backToStart() {
    showScreen('startScreen');
}
