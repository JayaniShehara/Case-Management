const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const BaseService = require('./BaseService');
const User = require('../models/User');

const secretKey = "bzo4aAy8hEcHcNi1aBKxpwpIuVhpCKgE";

class UserService extends BaseService {
    constructor() {
        super(User);
    }

    async register({ username, password, role }, currentUserRole) {
        if (currentUserRole !== 'admin') {
            throw { status: 403, message: 'Only Admin can register users' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.model.create({ username, password: hashedPassword, role });
        return user;
    }

    async login({ username, password }) {
        const user = await this.model.findOne({ where: { username } });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw { status: 401, message: 'Invalid credentials' };
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role },
            secretKey,
            { expiresIn: '1h' }
        );

        return {
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        };
    }
}

module.exports = new UserService();