import express from 'express'
import { authenticateToken,handleLogin,handleLogout,handleSignup,verifyClient} from '../controller/clientAuth.js' 

const clientRouter=express.Router();

clientRouter.post('/signup',handleSignup);
clientRouter.post('/login',handleLogin);
clientRouter.get('/verifyClient',authenticateToken);
clientRouter.get('/logout',handleLogout);
export default clientRouter;