const express = require("express");
const cors = require("cors");

require("dotenv").config();

const app = express();



app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true
}));


app.use(express.json());

const attemptRoutes =
require("./routes/attemptRoutes");

const examRoutes =
require("./routes/examRoutes");

const authRoutes =
require("./routes/authRoutes");

const questionRoutes =
require("./routes/questionRoutes");

app.use(
"/api/auth",
authRoutes
);

app.use(
"/api/exams",
examRoutes
);

app.use(
"/api/questions",
questionRoutes
);

app.use(
"/api/attempts",
attemptRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(
5000,
()=>{
console.log(
"Server running on port 5000"
);
}
);

