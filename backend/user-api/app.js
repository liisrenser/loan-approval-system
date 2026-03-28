const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/status', (req, res) => {
  const { amount, period, idcode } = req.body;

  res.json({
    message: ` ${amount}€, ${period} kuud, ID: ${idcode}`
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});