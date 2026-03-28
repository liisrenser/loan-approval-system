const button = document.getElementById('test-button');
const result = document.getElementById('result');

button.addEventListener('click', async () => {
  try {
    const response = await fetch('http://localhost:3000/status');
    const data = await response.json();

    result.textContent = data.message;
  } catch (error) {
    result.textContent = 'Connection failed';
    console.error(error);
  }
});