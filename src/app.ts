import express from "express";

const PORT = 3000;

const app = express();

app.get("/check", (_req, res) => {
    res.status(200).json({ message: "ok" })
})

app.listen(PORT, () => {
    console.log(`server is listening on ${PORT}`)
})