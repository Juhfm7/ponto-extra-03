const UserService = require('../services/userService');

const loginController = (req, res) => {
  const { username, password } = req.body;
  const user = UserService.login(username, password);
  if (user) {
    res.status(200).json({ message: 'Login successful', user });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

module.exports = { loginController };
