const express = require('express');
const bodyParser = require('body-parser');
const { loginController } = require('./src/controllers/loginController');

const app = express();
app.use(bodyParser.json());

app.post('/login', loginController);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
