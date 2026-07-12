const express = require("express");

const app = express();

// Read the port from an environment variable
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("🚀 Hello! Task 5 Docker Application is running successfully.");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});