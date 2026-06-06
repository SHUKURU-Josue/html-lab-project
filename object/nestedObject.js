const birthInput = document.getElementById('birthDate');
const ageResult = document.getElementById('ageResult');

function calculateFromInput() {
  const val = birthInput.value; // "YYYY-MM-DD"
  if (!val) { ageResult.textContent = ''; return; }
  const birthDate = new Date(val);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
  ageResult.textContent = age;
}

document.getElementById('myButton').addEventListener('click', calculateFromInput);
