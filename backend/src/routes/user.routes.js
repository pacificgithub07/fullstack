import express from 'express' ;

import loginUser from '../controllers/loginUser.Controller.js'
import registerUser from '../controllers/user.Controller.js';

const router = express.Router();

router.post('/register', registerUser);

router.post('/loginUser' ,loginUser);


export default router ;

