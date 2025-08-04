const userService = require('../services/UserService');

exports.registerUser = async (req, res) => {
    try {
        const user = await userService.register(req.body, req.user.role);
        res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to register user' });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { token, user } = await userService.login(req.body);
        res.json({ message: 'Login successful', token, user });
    } catch (error) {
        res.status(error.status || 500).json({ error: error.message || 'Failed to login' });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve users' });
    }
};