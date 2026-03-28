const button = document.getElementById('test-button');
const result = document.getElementById('result');

const amountInput = document.getElementById('amount');
const periodInput = document.getElementById('period');
const idInput = document.getElementById('idcode');

idInput.addEventListener('input', () => {
  idInput.value = idInput.value.replace(/\D/g, '');
});

button.addEventListener('click', async () => {
  const amount = parseInt(amountInput.value);
  const period = parseInt(periodInput.value);
  const idcode = idInput.value;

  if (isNaN(amount) || amount < 2000 || amount > 10000) {
    result.textContent = 'Summa peab olema 2000–10000 €';
    return;
  }

  if (!period || period < 12 || period > 60) {
    result.textContent = 'Periood peab olema 12–60 kuud';
    return;
  }

  if (idcode.length !== 11) {
    result.textContent = 'Isikukood peab olema 11 numbrit';
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/status', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount,
        period,
        idcode
      })
    });

    const data = await response.json();
    result.textContent = data.message;

  } catch (error) {
    result.textContent = 'Connection failed';
    console.error(error);
  }
});