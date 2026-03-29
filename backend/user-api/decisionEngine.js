const USERS = {
  '49002010965': { debt: true, creditModifier: 0 },
  '49002010976': { debt: false, creditModifier: 100 },
  '49002010987': { debt: false, creditModifier: 300 },
  '49002010998': { debt: false, creditModifier: 1000 },
};

const MIN_AMOUNT = 2000;
const MAX_AMOUNT = 10000;
const MIN_PERIOD = 12;
const MAX_PERIOD = 60;

function calculateScore(creditModifier, amount, period) {
  return (creditModifier / amount) * period;
}

function isValidAmount(amount) {
  return Number.isInteger(amount) && amount >= MIN_AMOUNT && amount <= MAX_AMOUNT;
}

function isValidPeriod(period) {
  return Number.isInteger(period) && period >= MIN_PERIOD && period <= MAX_PERIOD;
}

function getUserProfile(idcode) {
  return USERS[idcode] || null;
}

function findBestAmountForPeriod(period, creditModifier) {
  for (let amount = MAX_AMOUNT; amount >= MIN_AMOUNT; amount -= 100) {
    const score = calculateScore(creditModifier, amount, period);
    if (score >= 1) {
      return amount;
    }
  }
  return 0;
}

function findBestOffer(requestedAmount, requestedPeriod, creditModifier) {
  // 1. Proovi kõigepealt kasutaja valitud perioodi
  const amountForRequestedPeriod = findBestAmountForPeriod(requestedPeriod, creditModifier);

  if (amountForRequestedPeriod > 0) {
    return {
      amount: amountForRequestedPeriod,
      period: requestedPeriod,
    };
  }

  // 2. Kui valitud perioodiga ei saa midagi pakkuda,
  //    proovi teisi perioode
  let bestAmount = 0;
  let bestPeriod = 0;

  for (let period = MIN_PERIOD; period <= MAX_PERIOD; period++) {
    if (period === requestedPeriod) continue;

    const amount = findBestAmountForPeriod(period, creditModifier);

    if (
      amount > bestAmount ||
      (amount === bestAmount && bestPeriod === 0)
    ) {
      bestAmount = amount;
      bestPeriod = period;
    }
  }

  if (bestAmount === 0) {
    return null;
  }

  return {
    amount: bestAmount,
    period: bestPeriod,
  };
}

function decideLoan({ amount, period, idcode }) {
  if (!isValidAmount(amount)) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Summa peab olema vahemikus 2000–10000 €',
    };
  }

  if (!isValidPeriod(period)) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Periood peab olema vahemikus 12–60 kuud',
    };
  }

  if (!/^\d{11}$/.test(idcode)) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Isikukood peab olema 11 numbrit',
    };
  }

  const user = getUserProfile(idcode);

  if (!user) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Tundmatu isikukood',
    };
  }

  if (user.debt) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Otsus: negatiivne. Kliendil on võlg.',
    };
  }

  const offer = findBestOffer(amount, period, user.creditModifier);

  if (!offer) {
    return {
      decision: 'negative',
      approvedAmount: 0,
      approvedPeriod: 0,
      message: 'Otsus: negatiivne. Sobivat pakkumist ei leitud.',
    };
  }

  return {
    decision: 'positive',
    approvedAmount: offer.amount,
    approvedPeriod: offer.period,
    message: `Otsus: positiivne. Pakume ${offer.amount}€ perioodiga ${offer.period} kuud.`,
  };
}

module.exports = {
  decideLoan,
};