require('dotenv').config()
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Best of luck for your Backed Course!</h1>");
});

app.get("/login", (req, res) => {
    res.send("User Login Page")
})

app.listen(process.env.PORT, () => {
    console.log(`App is listening on port: ${port}`);
});


