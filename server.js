const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.static("public"));

const API_KEY = process.env.API_KEY;

app.get("/weather", async (req, res) => {

    const city = req.query.city;

    try {

        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        res.json(response.data);

    } catch (err) {

        res.status(404).json({
            message: "City not found"
        });

    }

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});