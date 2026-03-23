const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

function showPage(hash) {
  const target = hash && document.querySelector(hash) ? hash : '#home';

  pages.forEach((page) => {
    page.classList.toggle('active', `#${page.id}` === target);
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === target);
  });

  if (siteNav.classList.contains('open')) {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
}

window.addEventListener('hashchange', () => showPage(window.location.hash));
showPage(window.location.hash);

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

const checks = document.querySelectorAll('.study-check');
const checklistMessage = document.getElementById('checklist-message');
const resetChecklist = document.getElementById('reset-checklist');

function updateChecklist() {
  const complete = [...checks].filter((check) => check.checked).length;
  checklistMessage.textContent = `${complete} of 3 steps complete`;

  if (complete === 3) {
    checklistMessage.textContent = 'Great! You are ready to begin revising.';
  }
}

checks.forEach((check) => check.addEventListener('change', updateChecklist));
resetChecklist.addEventListener('click', () => {
  checks.forEach((check) => {
    check.checked = false;
  });
  updateChecklist();
});

const studyGoal = document.getElementById('study-goal');
const strategySelect = document.getElementById('strategy-select');
const strategyButton = document.getElementById('strategy-button');
const strategyOutput = document.getElementById('strategy-output');

strategyButton.addEventListener('click', () => {
  const goal = studyGoal.value.trim();
  const strategy = strategySelect.value;

  if (!goal || !strategy) {
    strategyOutput.textContent = 'Add a goal and choose a strategy.';
    return;
  }

  strategyOutput.textContent = `Today, work on ${goal}. ${strategy}`;
});

const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const timerLength = document.getElementById('timer-length');
const lengthOutput = document.getElementById('length-output');
const timerMessage = document.getElementById('timer-message');
const startTimerBtn = document.getElementById('start-timer');
const pauseTimerBtn = document.getElementById('pause-timer');
const resetTimerBtn = document.getElementById('reset-timer');

let timerMinutes = Number(timerLength.value);
let timeLeft = timerMinutes * 60;
let timerInterval = null;

function renderTime() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  minutesDisplay.textContent = String(mins).padStart(2, '0');
  secondsDisplay.textContent = String(secs).padStart(2, '0');
}

renderTime();

timerLength.addEventListener('input', () => {
  timerMinutes = Number(timerLength.value);
  lengthOutput.textContent = timerMinutes;
  timeLeft = timerMinutes * 60;
  renderTime();
});

startTimerBtn.addEventListener('click', () => {
  if (timerInterval) return;

  timerMessage.textContent = 'Timer is running.';
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    renderTime();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerMessage.textContent = 'Time is up. Well done.';
      alert('Revision session complete!');
    }
  }, 1000);
});

pauseTimerBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerMessage.textContent = 'Timer paused.';
});

resetTimerBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timeLeft = timerMinutes * 60;
  renderTime();
  timerMessage.textContent = 'Timer reset.';
});

const helpForm = document.getElementById('help-form');
const formResponse = document.getElementById('form-response');

helpForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('student-name').value.trim();
  const supportType = document.getElementById('support-type').value;
  const message = document.getElementById('support-message').value.trim();

  if (!name || !supportType || !message) {
    formResponse.textContent = 'Please complete all fields before sending.';
    return;
  }

  formResponse.textContent = `Thanks ${name}. Your message has been sent to the support team.`;
  helpForm.reset();
});
