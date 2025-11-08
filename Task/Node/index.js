import express from 'express';


const app = express();

const validateHeader = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) res.status(400).json({ message: "missing api header" });

    if (apiKey !== 'mysecret') res.status(401).json({ message: "unauthorized..." })
    next();
}


app.get("/secure", validateHeader, (req, res) => {
    res.send("you accessed a protected route")
})


app.listen(3000, () => console.log(`http://localhost:3000`))