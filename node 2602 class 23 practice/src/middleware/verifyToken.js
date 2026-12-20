const jwt = require('jsonwebtoken');
const apiResponse = require('../utils/apiResponse');
const UserModel = require('../model/auth.model');

const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return apiResponse(res, 401, false, 'Access token is missing or invalid');
        }

        const token = authHeader.split(' ')[1];

        jwt.verify(token, process.env.privateKey, async (err, decoded) => {
            if (err) {
                return apiResponse(res, 403, false, 'Token is expired or invalid');
            }

            const user = await UserModel.findById(decoded.id);
            if (!user) {
                return apiResponse(res, 404, false, 'User no longer exists');
            }

            req.user = user;
            next();
        });

    } catch (error) {
        return apiResponse(res, 500, false, 'Internal server error in authentication');
    }
};

module.exports = verifyToken;