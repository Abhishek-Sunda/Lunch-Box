//Import Modules
const express  = require("express");
const path     = require("path");
const helmet   = require("helmet");

//Creating the Express application
const app      = express();
const PORT     = 3000;


//Middleware 1 – Security - Enables security-related HTTP headers.
app.use(helmet()); 
//Middleware 2 – JSON parsing
app.use(express.json());
//Middleware 3 – Form parsing
app.use(express.urlencoded({ extended: true }));


//Make the files inside the public folder accessible to the browser.
app.use(express.static(path.join(__dirname, "../public")));

// Routes (Eariler using this For Front end now moved to React)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

// server Start
app.listen(PORT, () => {
    console.log(`Lunch Box Server running at http://localhost:${PORT}`);
});