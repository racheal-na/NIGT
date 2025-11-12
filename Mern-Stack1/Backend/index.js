import express from "express"
import adminRouter from "./src/routes/adminAuth.js"
import clientRouter from "./src/routes/clientAuth.js"
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(express.json({limit:'10mb'}));
app.use(express.urlencoded({extended: true,limit:'10mb'}));
app.use(cookieParser());
app.use(cors({
    origin: ["http://localhost:5173"],
    credentails: true
}));

app.use('/clientAuth', clientRouter)
app.use('/adminAuth',adminRouter)

app.listen(5000)

export default app