import jwt from 'jsonwebtoken';

export const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'abc@123', {
        expiresIn: '2d',
    });
};
