// Take Quiz Script

// Load quiz from localStorage
const quizData = JSON.parse(localStorage.getItem("myQuiz")) || [];

if (quizData.length === 0) {
  alert("No quizzes available yet. Please ask admin to create one.");
} else {
  let currentQuestion = 0;
  let score = 0;
  let timeLeft = 10;
  let timerId;

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const progressEl = document.getElementById("progress");
  const nextBtn = document.getElementById("next-btn");
  const timerEl = document.getElementById("timer");
  const homeBtn = document.getElementById("home-btn");

  function loadQuestion() {
    clearInterval(timerId);
    timeLeft = 10;
    timerEl.textContent = `${timeLeft}s`;
    timerId = setInterval(updateTimer, 1000);

    const current = quizData[currentQuestion];
    questionEl.textContent = current.question;
    progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;

    optionsEl.innerHTML = "";
    current.options.forEach(option => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.className = "option-btn";
      btn.addEventListener("click", () => selectOption(option, btn));
      li.appendChild(btn);
      optionsEl.appendChild(li);
    });
  }

  function updateTimer() {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      nextQuestion();
    }
  }

  function selectOption(selected, btn) {
    clearInterval(timerId);

    const correct = quizData[currentQuestion].correct;
    const buttons = document.querySelectorAll("#options button");
    buttons.forEach(b => b.disabled = true);

    if (selected === correct) {
      btn.style.background = "green";
      score++;
    } else {
      btn.style.background = "red";
      buttons.forEach(b => {
        if (b.textContent === correct) b.style.background = "green";
      });
    }
  }

  function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    questionEl.textContent = `Quiz Finished! Your score: ${score} / ${quizData.length}`;
    optionsEl.innerHTML = "";
    progressEl.textContent = "";
    timerEl.style.display = "none";
    nextBtn.style.display = "none";
  }

  nextBtn.addEventListener("click", nextQuestion);
  homeBtn.addEventListener("click", () => window.location.href = "index.html");

  // Load first question
  loadQuestion();
}

function showResult(){
  questionEl.textContent = "Quiz Finished!";
  optionsEl.innerHTML = "";
  progressEl.textContent = "";
  timerEl.style.display = "none";
  nextBtn.style.display = "none";

  // Score percentage
  const percent = (score / quizData.length) * 100;
  let color = "#667eea"; // default blue
  let message = "Well Done!";

  if(percent >= 80){
    color = "#48bb78"; // green
    message = "Excellent!";
  } else if(percent >= 50){
    color = "#f6ad55"; // orange
    message = "Good!";
  } else {
    color = "#f56565"; // red
    message = "Better Luck Next Time!";
  }

  // Show colorful scoreboard
  resultEl.innerHTML = `
    <div style="background: linear-gradient(135deg, #fef9c3, #fbb6ce); 
                padding: 20px; 
                border-radius: 15px; 
                color: ${color}; 
                font-size: 22px; 
                font-weight: bold;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
      ${message} <br>
      Your Score: <span style="color:${color}">${score}</span> / ${quizData.length}
    </div>
  `;
}

function showResult() {
  questionEl.textContent = "Quiz Finished!";
  optionsEl.innerHTML = "";
  progressEl.textContent = "";
  timerEl.style.display = "none";
  nextBtn.style.display = "none";

  const percent = (score / quizData.length) * 100;
  let color = "#667eea"; // default blue
  let message = "Well Done!";

  if (percent >= 80) {
    color = "#48bb78"; // green
    message = "🎉 Excellent! 🎉";
  } else if (percent >= 50) {
    color = "#f6ad55"; // orange
    message = "🙂 Good Job!";
  } else {
    color = "#f56565"; // red
    message = "😅 Try Again!";
  }

  // Colorful, animated result card
  resultEl.innerHTML = `
    <div id="result-card">
      <h2 style="color:${color}; margin-bottom:15px;">${message}</h2>
      <p style="font-size:20px; font-weight:bold;">Your Score: <span style="color:${color}">${score}</span> / ${quizData.length}</p>
      <button id="retry-btn">Retry Quiz</button>
      <button id="home-btn-final">Back Home</button>
    </div>
  `;

  // CSS animations
  const style = document.createElement('style');
  style.innerHTML = `
    #result-card {
      background: linear-gradient(135deg,#fef9c3,#fbb6ce);
      padding: 25px;
      border-radius: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      animation: bounceIn 0.8s ease;
    }
    #result-card button {
      margin: 10px;
      padding: 12px 20px;
      font-size: 16px;
      font-weight: bold;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      transition: 0.3s;
    }
    #result-card button:hover {
      transform: scale(1.05);
    }
    #retry-btn { background:#667eea; color:white; }
    #home-btn-final { background:#48bb78; color:white; }
    @keyframes bounceIn {
      0% { transform: scale(0.5); opacity: 0; }
      60% { transform: scale(1.2); opacity: 1; }
      100% { transform: scale(1); }
    }
  `;
  document.head.appendChild(style);

  // Buttons functionality
  document.getElementById('retry-btn').addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    timerEl.style.display = "block";
    nextBtn.style.display = "block";
    resultEl.innerHTML = "";
    loadQuestion();
  });
  document.getElementById('home-btn-final').addEventListener('click', () => {
    window.location.href = "index.html";
  });

  // Optional: Confetti effect
  confettiEffect();
}

// Simple confetti effect
function confettiEffect() {
  const colors = ['#48bb78','#667eea','#f56565','#f6ad55','#a78bfa'];
  for(let i=0;i<50;i++){
    const confetti = document.createElement('div');
    confetti.style.position = 'absolute';
    confetti.style.width = confetti.style.height = Math.random()*10 + 5 + 'px';
    confetti.style.background = colors[Math.floor(Math.random()*colors.length)];
    confetti.style.top = Math.random()*window.innerHeight + 'px';
    confetti.style.left = Math.random()*window.innerWidth + 'px';
    confetti.style.opacity = Math.random();
    confetti.style.borderRadius = '50%';
    confetti.style.animation = `fall ${2+Math.random()*3}s linear forwards`;
    document.body.appendChild(confetti);
    setTimeout(()=> confetti.remove(),5000);
  }

  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes fall {
      0% { transform: translateY(0) rotate(0deg); }
      100% { transform: translateY(500px) rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

function showResult() {
  questionEl.textContent = "";
  optionsEl.innerHTML = "";
  progressEl.textContent = "";
  timerEl.style.display = "none";
  nextBtn.style.display = "none";

  const percent = (score / quizData.length) * 100;
  let color = "#667eea";
  let message = "Well Done!";

  if (percent >= 80) {
    color = "#48bb78"; // green
    message = "🎉 Excellent! 🎉";
  } else if (percent >= 50) {
    color = "#f6ad55"; // orange
    message = "🙂 Good Job!";
  } else {
    color = "#f56565"; // red
    message = "😅 Try Again!";
  }

  resultEl.innerHTML = `
    <div id="result-card">
      <h2 class="bounce" style="color:${color}">${message}</h2>
      <p class="slide-in">Your Score: <span style="color:${color}; font-size:24px;">${score}</span> / ${quizData.length}</p>
      <button id="retry-btn">Retry Quiz</button>
      <button id="home-btn-final">Back Home</button>
    </div>
  `;

  // Add CSS animations dynamically
  const style = document.createElement("style");
  style.innerHTML = `
    #result-card {
      background: linear-gradient(135deg,#fef9c3,#fbb6ce);
      padding: 25px;
      border-radius: 20px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      animation: fadeIn 0.8s ease forwards;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    #result-card h2 { font-size: 28px; margin-bottom: 15px; }
    #result-card p { font-size: 20px; margin-bottom: 20px; }
    #result-card button {
      margin: 10px;
      padding: 12px 20px;
      font-size: 16px;
      font-weight: bold;
      border-radius: 10px;
      border: none;
      cursor: pointer;
      transition: 0.3s;
    }
    #result-card button:hover { transform: scale(1.1); }
    #retry-btn { background:#667eea; color:white; }
    #home-btn-final { background:#48bb78; color:white; }

    @keyframes fadeIn { 0%{opacity:0; transform:scale(0.5);} 100%{opacity:1; transform:scale(1);} }
    .bounce { animation: bounce 0.8s; }
    @keyframes bounce {
      0% { transform: translateY(-50px); opacity:0; }
      60% { transform: translateY(10px); opacity:1; }
      100% { transform: translateY(0); }
    }
    .slide-in { animation: slideIn 1s ease forwards; }
    @keyframes slideIn { 0% { transform: translateX(-100%); opacity:0; } 100% { transform: translateX(0); opacity:1; } }
  `;
  document.head.appendChild(style);

  // Buttons
  document.getElementById("retry-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    timerEl.style.display = "block";
    nextBtn.style.display = "block";
    resultEl.innerHTML = "";
    loadQuestion();
  });
  document.getElementById("home-btn-final").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  // Confetti animation
  confettiEffect();
}

// Confetti
function confettiEffect() {
  const colors = ['#48bb78','#667eea','#f56565','#f6ad55','#a78bfa'];
  for(let i=0;i<80;i++){
    const confetti = document.createElement('div');
    confetti.style.position='absolute';
    confetti.style.width=confetti.style.height=Math.random()*10+5+'px';
    confetti.style.background=colors[Math.floor(Math.random()*colors.length)];
    confetti.style.top=Math.random()*window.innerHeight+'px';
    confetti.style.left=Math.random()*window.innerWidth+'px';
    confetti.style.borderRadius='50%';
    confetti.style.opacity=Math.random();
    confetti.style.animation=`fall ${2+Math.random()*3}s linear forwards`;
    document.body.appendChild(confetti);
    setTimeout(()=>confetti.remove(),5000);
  }
  const style=document.createElement('style');
  style.innerHTML=`@keyframes fall{0%{transform:translateY(0) rotate(0deg);}100%{transform:translateY(500px) rotate(360deg);}}`;
  document.head.appendChild(style);
}

function showResult() {
  questionEl.style.display = "none";
  optionsEl.style.display = "none";
  progressEl.style.display = "none";
  timerEl.style.display = "none";
  nextBtn.style.display = "none";

  const percent = (score / quizData.length) * 100;
  let color = "#667eea";
  let message = "Well Done!";

  if (percent >= 80) { color = "#48bb78"; message = "🎉 Excellent! 🎉"; }
  else if (percent >= 50) { color = "#f6ad55"; message = "🙂 Good Job!"; }
  else { color = "#f56565"; message = "😅 Try Again!"; }

  resultEl.innerHTML = `
    <div id="result-card">
      <h2 class="glow-text">${message}</h2>
      <p class="score-count">Your Score: <span>${score}</span> / ${quizData.length}</p>
      <div class="result-buttons">
        <button id="retry-btn">Retry Quiz</button>
        <button id="home-btn-final">Back Home</button>
      </div>
    </div>
  `;

  // Add animations dynamically
  const style = document.createElement("style");
  style.innerHTML = `
    #result-card {
      padding: 30px;
      border-radius: 20px;
      background: linear-gradient(135deg,#fef9c3,#fbb6ce);
      box-shadow: 0 10px 25px rgba(0,0,0,0.4);
      animation: popIn 0.8s ease forwards;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .glow-text {
      font-size: 32px;
      font-weight: bold;
      animation: glow 1.5s infinite alternate;
    }
    @keyframes glow {
      0% { text-shadow: 0 0 10px #fff, 0 0 20px #48bb78; }
      50% { text-shadow: 0 0 20px #fff, 0 0 40px #48bb78; }
      100% { text-shadow: 0 0 10px #fff, 0 0 20px #48bb78; }
    }
    .score-count { font-size: 28px; margin: 20px 0; }
    #result-card button {
      margin: 10px;
      padding: 12px 20px;
      font-size: 16px;
      font-weight: bold;
      border: none;
      border-radius: 12px;
      cursor: pointer;
      transition: transform 0.3s, box-shadow 0.3s;
    }
    #result-card button:hover { transform: scale(1.1); box-shadow: 0 5px 15px rgba(0,0,0,0.3); }
    #retry-btn { background:#667eea; color:white; }
    #home-btn-final { background:#48bb78; color:white; }
    @keyframes popIn { 0%{opacity:0; transform:scale(0.5);} 100%{opacity:1; transform:scale(1);} }
  `;
  document.head.appendChild(style);

  // Buttons
  document.getElementById("retry-btn").addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    timerEl.style.display = "block";
    nextBtn.style.display = "block";
    resultEl.innerHTML = "";
    loadQuestion();
  });
  document.getElementById("home-btn-final").addEventListener("click", () => {
    window.location.href = "index.html";
  });

  // Confetti
  confettiEffect();
}

