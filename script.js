const $ = (selector) => document.querySelector(selector);

$('#year').textContent = new Date().getFullYear();

// Mobile navigation
const nav = $('#mainNav');
$('#menuToggle').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  $('#menuToggle').setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  $('#menuToggle').setAttribute('aria-expanded', 'false');
}));

// Theme switch
$('#themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const dark = document.body.classList.contains('dark-mode');
  $('#themeToggle').textContent = dark ? '☀️ Light mode' : '🌙 Dark mode';
});

// Search and category filter for issue cards
function filterIssues() {
  const term = $('#issueSearch').value.toLowerCase().trim();
  const category = $('#issueFilter').value;
  let visible = 0;
  document.querySelectorAll('.issue-card').forEach(card => {
    const matchesText = `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(term);
    const matchesCategory = category === 'all' || card.dataset.category === category;
    const show = matchesText && matchesCategory;
    card.hidden = !show;
    if (show) visible++;
  });
  $('#noIssues').hidden = visible !== 0;
}
$('#issueSearch').addEventListener('input', filterIssues);
$('#issueFilter').addEventListener('change', filterIssues);

// Random eco tip
const tips = [
  'Carry a reusable bottle instead of buying single-use bottles.',
  'Switch off lights when you leave a room.',
  'Use both sides of a sheet of paper when possible.',
  'Choose walking, cycling or public transport when practical and safe.',
  'Sort waste according to your local recycling rules.',
  'Take only the food you can finish to help reduce food waste.'
];
$('#tipButton').addEventListener('click', () => {
  $('#dailyTip').textContent = tips[Math.floor(Math.random() * tips.length)];
});

// Recycling reminder
const reminders = [
  'Remember: recycling rules differ by location. Check what your local service accepts.',
  'Keep recyclable paper and cardboard clean and dry.',
  'Empty containers before placing them in the correct recycling bin.',
  'When in doubt, check local guidance rather than placing an item in recycling.'
];
$('#recycleButton').addEventListener('click', () => {
  $('#recycleMessage').textContent = reminders[Math.floor(Math.random() * reminders.length)];
});

// Quiz
const questions = [
  {q:'Which action can help save electricity at home?',a:['Leaving lights on','Switching off unused lights','Opening the refrigerator often'],correct:1,why:'Switching off lights when they are not needed saves electricity.'},
  {q:'What does recycling help us do?',a:['Use materials again','Create more litter','Waste more resources'],correct:0,why:'Recycling allows suitable materials to be processed and used again.'},
  {q:'Which is often a greener way to travel a short distance?',a:['Walking','Taking a separate car trip','Leaving a vehicle idling'],correct:0,why:'Walking creates no direct vehicle emissions.'},
  {q:'What should you do with litter?',a:['Leave it outdoors','Put it in an appropriate bin','Drop it into a river'],correct:1,why:'Dispose of litter properly so it does not pollute natural spaces.'},
  {q:'Why are forests important?',a:['They provide habitats','They make all pollution disappear','They are not useful to wildlife'],correct:0,why:'Forests provide habitats, store carbon and support biodiversity.'}
];
let questionIndex = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const q = questions[questionIndex];
  $('#quizProgress').textContent = `Question ${questionIndex + 1} of ${questions.length}`;
  $('#quizScore').textContent = `Score: ${score}`;
  $('#questionText').textContent = q.q;
  $('#progressBar').style.width = `${(questionIndex / questions.length) * 100}%`;
  $('#quizFeedback').textContent = '';
  $('#answerOptions').innerHTML = '';
  answered = false;
  q.a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    button.textContent = answer;
    button.addEventListener('click', () => chooseAnswer(index));
    $('#answerOptions').appendChild(button);
  });
  $('#nextQuestion').hidden = true;
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const q = questions[questionIndex];
  const buttons = [...document.querySelectorAll('.answer-option')];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add('correct');
    else if (i === index) button.classList.add('wrong');
  });
  if (index === q.correct) {
    score++;
    $('#quizFeedback').textContent = `Correct! ${q.why}`;
  } else {
    $('#quizFeedback').textContent = `Not quite. ${q.why}`;
  }
  $('#quizScore').textContent = `Score: ${score}`;
  $('#nextQuestion').hidden = false;
}
function startQuiz() {
  questionIndex = 0;
  score = 0;
  $('#startQuiz').hidden = true;
  $('#restartQuiz').hidden = true;
  renderQuestion();
}
$('#startQuiz').addEventListener('click', startQuiz);
$('#restartQuiz').addEventListener('click', startQuiz);
$('#nextQuestion').addEventListener('click', () => {
  questionIndex++;
  if (questionIndex < questions.length) {
    renderQuestion();
  } else {
    $('#questionText').textContent = `Quiz complete! You scored ${score} out of ${questions.length}.`;
    $('#answerOptions').innerHTML = '';
    $('#quizFeedback').textContent = score === questions.length ? 'Excellent work!' : 'Great effort. Review the sections and try again!';
    $('#quizProgress').textContent = 'Completed';
    $('#progressBar').style.width = '100%';
    $('#nextQuestion').hidden = true;
    $('#restartQuiz').hidden = false;
  }
});

// Gallery lightbox
const lightbox = $('#lightbox');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    $('#lightboxImage').src = item.dataset.full;
    lightbox.showModal();
  });
});
function closeLightbox() { lightbox.close(); $('#lightboxImage').src = ''; }
$('#closeLightbox').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});

// Contact form: front-end validation/demo only (does not send email)
$('#contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  $('#formMessage').textContent = 'Thank you! Your form is valid. This demo does not send or store messages.';
  form.reset();
});

// Back-to-top button
const topButton = $('#backToTop');
window.addEventListener('scroll', () => {
  topButton.style.display = window.scrollY > 400 ? 'block' : 'none';
});
topButton.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
