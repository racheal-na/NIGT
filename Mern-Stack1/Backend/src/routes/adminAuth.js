import express from "express"
import { handleSignup, handleLogin, handleLogout, verifyAdmin, authenticateToken} from "../controller/adminAuth.js";

const adminRouter = express.Router();


adminRouter.post('/signup', handleSignup);
adminRouter.post('/login', handleLogin);
adminRouter.get('/logout', handleLogout);
adminRouter.get('/verifyAdmin',authenticateToken, verifyAdmin);

export default adminRouter;