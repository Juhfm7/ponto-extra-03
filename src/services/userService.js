const users = require('../models/userModel');

class UserService {
  static login(username, password) {
    const user = users.find(u => u.username === username && u.password === password);
    return user || null;
  }
}

module.exports = UserService;
