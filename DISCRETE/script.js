const edgeOrder = [0, 1, 2];
let currentEdge = 0;
const edgeLines = document.querySelectorAll('[data-edge]');
const count = document.querySelector('#edge-count');
const total = document.querySelector('#total-weight');
const nextButton = document.querySelector('#next-edge');
const resetButton = document.querySelector('#reset-mst');

function updateMst() {
  edgeLines.forEach((line, index) => line.classList.toggle('active', index < currentEdge && edgeOrder.includes(index)));
  count.textContent = `${currentEdge} / 3`;
  total.textContent = [0, 1, 3, 6][currentEdge];
  nextButton.innerHTML = currentEdge === 3 ? 'MST complete <span>✓</span>' : 'Add next edge <span>→</span>';
  nextButton.disabled = currentEdge === 3;
  nextButton.style.opacity = currentEdge === 3 ? '.65' : '1';
}
nextButton.addEventListener('click', () => { if (currentEdge < 3) { currentEdge += 1; updateMst(); } });
resetButton.addEventListener('click', () => { currentEdge = 0; updateMst(); });
updateMst();

document.querySelectorAll('[data-quiz]').forEach((quiz) => {
  quiz.querySelectorAll('.quiz-card').forEach((card) => {
    card.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () => {
        const correct = button.dataset.choice === card.dataset.answer;
        card.querySelectorAll('button').forEach((option) => option.classList.remove('correct', 'wrong'));
        button.classList.add(correct ? 'correct' : 'wrong');
        if (correct) {
          card.dataset.correct = 'true';
          card.querySelector('.quiz-feedback').textContent = 'Correct — nice work! You can still change your answer.';
        } else {
          card.dataset.correct = 'false';
          card.querySelector('.quiz-feedback').textContent = 'Try again — choose another answer.';
        }
        quiz.querySelector('.quiz-score span').textContent = [...quiz.querySelectorAll('.quiz-card')].filter((item) => item.dataset.correct === 'true').length;
      });
    });
  });
});
