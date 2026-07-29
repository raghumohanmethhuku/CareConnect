const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

const connectDB = require('./config/db.js');

dotenv.config();
console.log(
    "Gemini key loaded:",
    process.env.GEMINI_API_KEY ? "YES" : "NO"
);
const hospitalRouter = require("./routes/hospitalRouter");
const homeRouter = require('./routes/homeRouters');
const authRouter = require('./routes/authRouter.js');
const sosRouter = require("./routes/sosRouter");
const emergencyContactRouter = require("./routes/emergencyContactRouter");
const aiRouter = require("./routes/aiRouter");  



const app = express();


const port = 5000;

app.use(express.json());
app.use(cors());

app.use('/home', homeRouter);
app.use('/auth', authRouter);
app.use('/sos', sosRouter);
app.use('/emergency-contacts', emergencyContactRouter);
app.use("/ai-health-assistant", aiRouter);  
app.use("/hospitals", hospitalRouter);    // NEW

connectDB();

app.listen(port, () => {
    console.log(`our application is running on port: http://localhost:${port}`);
});