const triviaQuestions = {
    facil: [
        { question: "¿Qué país ganó el Mundial de Qatar 2022?", options: ["Francia", "Brasil", "Argentina", "Croacia"], correct: 2 },
        { question: "¿Cada cuántos años se juega un Mundial?", options: ["Cada 2", "Cada 3", "Cada 4", "Cada 5"], correct: 2 },
        { question: "¿Cuál es el país con más mundiales?", options: ["Alemania", "Italia", "Argentina", "Brasil"], correct: 3 },
        { question: "¿Qué selección ganó el Mundial 2010?", options: ["España", "Holanda", "Alemania", "Uruguay"], correct: 0 },
        { question: "¿En qué país se jugó el Mundial 2014?", options: ["Sudáfrica", "Brasil", "Rusia", "Qatar"], correct: 1 },
        { question: "¿Quién es el capitán de la Argentina?", options: ["Di María", "Messi", "Dibu Martínez", "De Paul"], correct: 1 },
        { question: "¿Cuántos mundiales tiene Argentina?", options: ["1", "2", "3", "4"], correct: 2 },
        { question: "¿Qué color es la camiseta de Italia?", options: ["Rojo", "Azul", "Blanco", "Verde"], correct: 1 },
        { question: "¿Mascota de Brasil 2014?", options: ["Fuleco", "Zakumi", "La'eeb", "Pique"], correct: 0 },
        { question: "¿En qué año Argentina ganó su primer mundial?", options: ["1974", "1978", "1982", "1986"], correct: 1 }
    ],
    normal: [
        { question: "¿Cuántos goles suma Messi en Mundiales con su actuación actual en 2026?", options: ["13", "16", "19", "20"], correct: 2 },
        { question: "¿Contra qué selecciones integró el Grupo J Argentina en 2026?", options: ["Brasil, Francia, Alemania", "Argelia, Austria, Jordania", "Italia, España, Inglaterra", "Chile, Perú, Uruguay"], correct: 1 },
        { question: "¿En qué mundial se usó el VAR por primera vez?", options: ["Brasil 2014", "Rusia 2018", "Qatar 2022", "2026"], correct: 1 },
        { question: "¿Qué país africano fue revelación en 2022?", options: ["Senegal", "Camerún", "Marruecos", "Ghana"], correct: 2 },
        { question: "¿Quién organizó el mundial 1930?", options: ["Uruguay", "Argentina", "Italia", "Francia"], correct: 0 },
        { question: "¿Quién fue el DT campeón en 1998?", options: ["Deschamps", "Zidane", "Aimé Jacquet", "Blanc"], correct: 2 },
        { question: "¿Cuál fue el último mundial de Brasil?", options: ["2002", "1994", "1998", "2006"], correct: 0 },
        { question: "¿Qué selección de Concacaf sorprendió en 2014?", options: ["México", "EEUU", "Costa Rica", "Honduras"], correct: 2 },
        { question: "¿Quién hizo hat-trick en la final de 1966?", options: ["Charlton", "Geoff Hurst", "Lineker", "Moore"], correct: 1 },
        { question: "¿A quién le ganó Francia la final de 2018?", options: ["Bélgica", "Croacia", "Inglaterra", "Argentina"], correct: 1 }
    ],
    dificil: [
        { question: "¿Cuántos goles le hizo Messi a Argelia en el Mundial 2026?", options: ["1", "2", "3", "4"], correct: 2 },
        { question: "¿Cuántos goles le marcó Messi a Austria en 2026?", options: ["1", "2", "3", "4"], correct: 1 },
        { question: "¿Cuántos goles le marcó Messi a Jordania en 2026?", options: ["1", "2", "3", "0"], correct: 0 }, // Corregido: opción índice 0 ("1") es la correcta
        { question: "¿Cuál fue el primer mundial con números en camisetas?", options: ["1930", "1934", "1950", "1954"], correct: 3 },
        { question: "¿Qué debutante de 2006 llegó a octavos?", options: ["Ghana", "Togo", "Angola", "Costa de Marfil"], correct: 0 },
        { question: "¿Qué país tiene más repechajes sin clasificar?", options: ["Luxemburgo", "San Marino", "Andorra", "Malta"], correct: 0 },
        { question: "¿En qué mundial fue 'La mano de Dios'?", options: ["1982", "1986", "1990", "1994"], correct: 1 },
        { question: "¿Qué mundial tuvo cuadrangular final en vez de final?", options: ["1930", "1934", "1938", "1950"], correct: 3 },
        { question: "¿Quién anotó en final de mundial siendo menor de 20 años (excluyendo a Pelé)?", options: ["Mbappé", "Owen", "Messi", "Ronaldo"], correct: 0 },
        { question: "¿Gol más rápido de la historia de los mundiales?", options: ["Francia 1998", "Corea-Japón 2002", "Alemania 2006", "Sudáfrica 2010"], correct: 1 }
    ]
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let correctAnswersCount = 0;
let playerName = "";
let selectedDifficulty = "";
let pointsPerQuestion = 0;

function validateAndStart(difficulty) {
    const name = document.getElementById("player-name").value.trim();
    if (!name) { alert("¡Por favor, decinos tu nombre!"); return; }
    playerName = name;
    startGame(difficulty);
}

function startGame(difficulty) {
    selectedDifficulty = difficulty;
    currentQuestions = [...triviaQuestions[difficulty]];
    currentQuestionIndex = 0;
    correctAnswersCount = 0;
    pointsPerQuestion = (difficulty === "facil" ? 10 : (difficulty === "normal" ? 20 : 30));
    
    document.getElementById("screen-welcome").classList.add("hidden");
    
    const gameScreen = document.getElementById("screen-game");
    gameScreen.classList.remove("hidden");
    gameScreen.classList.add("fade-in");
    
    document.getElementById("info-player").textContent = `👤 Jugador: ${playerName}`;
    document.getElementById("info-level").textContent = `Nivel: ${difficulty.toUpperCase()}`;
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= 10) { showResults(); return; }
    const q = currentQuestions[currentQuestionIndex];
    
    document.getElementById("info-score").textContent = `📋 Pregunta: ${currentQuestionIndex + 1}/10`;
    document.getElementById("info-points").textContent = `⭐ Puntos: ${correctAnswersCount * pointsPerQuestion}`;
    
    const dynamicContent = document.getElementById("quiz-dynamic-content");
    dynamicContent.classList.remove("fade-in");
    void dynamicContent.offsetWidth; 
    dynamicContent.classList.add("fade-in");

    document.getElementById("question-text").textContent = q.question;
    const cont = document.getElementById("options-container");
    cont.innerHTML = "";
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.textContent = opt;
        btn.onclick = (e) => checkAnswer(idx, e.target);
        cont.appendChild(btn);
    });
}

function checkAnswer(idx, btn) {
    const q = currentQuestions[currentQuestionIndex];
    const btns = document.querySelectorAll(".option-btn");
    
    btns.forEach(b => b.classList.add("no-click"));
    
    if (idx === q.correct) {
        btn.classList.add("correct");
        correctAnswersCount++;
    } else {
        btn.classList.add("wrong");
        btns[q.correct].classList.add("correct");
    }
    
    setTimeout(() => { 
        currentQuestionIndex++; 
        showQuestion(); 
    }, 2000);
}

function showResults() {
    document.getElementById("screen-game").classList.add("hidden");
    const resultScreen = document.getElementById("screen-result");
    resultScreen.classList.remove("hidden");
    resultScreen.classList.add("fade-in");
    
    const finalPoints = correctAnswersCount * pointsPerQuestion;
    const maxPoints = 10 * pointsPerQuestion;

    document.getElementById("result-text").innerHTML = `
        ¡Gran juego, <strong>${playerName}</strong>!<br>
        Completaste el modo <strong>${selectedDifficulty.toUpperCase()}</strong>.<br>
        Acertaste <strong>${correctAnswersCount}</strong> de 10 preguntas.<br>
        <span class="score-big">
            Puntaje: ${finalPoints} / ${maxPoints} Pts
        </span>
    `;
}

function resetGame() {
    document.getElementById("player-name").value = "";
    document.getElementById("screen-result").classList.add("hidden");
    document.getElementById("screen-welcome").classList.remove("hidden");
    document.getElementById("screen-welcome").classList.add("fade-in");
}