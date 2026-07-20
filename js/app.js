// Elementos del DOM
const timerDisplay = document.getElementById('timer');
const btnStart = document.getElementById('btn-start');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');

// Variables de estado
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

// Función para formatear el tiempo
function formatTime(totalMs) {
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const centiseconds = Math.floor((totalMs % 1000) / 10);

  const pad = (num) => String(num).padStart(2, '0');

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}<span class="timer-ms">.${pad(centiseconds)}</span>`;
}

// Función para actualizar la pantalla
function updateDisplay() {
  timerDisplay.innerHTML = formatTime(elapsedTime);
}

// Iniciar el cronómetro
function startTimer() {
  startTime = Date.now() - elapsedTime;
  
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10); // Actualiza aprox. cada 10ms

  // Actualizar clases de animación
  timerDisplay.classList.add('active');
  timerDisplay.classList.remove('paused');

  // Controlar estado de botones
  btnStart.disabled = true;
  btnPause.disabled = false;
  btnReset.disabled = false;
}

// Pausar el cronómetro
function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;

  // Actualizar clases de animación
  timerDisplay.classList.remove('active');
  timerDisplay.classList.add('paused');

  // Controlar estado de botones
  btnStart.disabled = false;
  btnPause.disabled = true;
  btnReset.disabled = false;
}

// Reiniciar el cronómetro
function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  
  updateDisplay();

  // Limpiar clases de animación
  timerDisplay.classList.remove('active', 'paused');

  // Controlar estado de botones
  btnStart.disabled = false;
  btnPause.disabled = true;
  btnReset.disabled = true;
}

// Event Listeners
btnStart.addEventListener('click', startTimer);
btnPause.addEventListener('click', pauseTimer);
btnReset.addEventListener('click', resetTimer);
