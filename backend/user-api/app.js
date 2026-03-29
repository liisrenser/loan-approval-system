const express = require('express');
const cors = require('cors');
const { decideLoan } = require('./decisionEngine');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/status', (req, res) => {
  const { amount, period, idcode } = req.body;

  const decision = decideLoan({
    amount: Number(amount),
    period: Number(period),
    idcode,
  });

  res.json(decision);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});