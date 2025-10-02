import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Route for saving data to Google Sheets
app.post("/api/save", async (req, res) => {
  try {
    const data = req.body; // dynamic data including sheetName

    // Google Apps Script Web App URL
    const scriptURL = "https://script.google.com/macros/s/AKfycbwYpFb_OCBpe-uw5ZQZ5lVJLAg7f7oUOkqd4Rnm6GggcMr7Zy6cvVO2ix_z0lkSo9ooLg/exec";

    const response = await fetch(scriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" }, // important!
      body: JSON.stringify(data),
    });

    const result = await response.json();
    res.json(result);

  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Test route
app.get('/', async (req, res) => {
  res.json('✅ This is an official server');
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
