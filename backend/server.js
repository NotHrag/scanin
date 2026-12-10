const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", function(req, res) {
    res.send("ScanIn backend is running");
});

app.listen(5000, function() {
    console.log("Server is running on port 5000");
});