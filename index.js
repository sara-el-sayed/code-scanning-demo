const express = require('express');
const app = express();

app.get('/test', (req, res) => {
  const userInput = req.query.q;
  eval(userInput); // 🚨 CodeQL should flag this
});
