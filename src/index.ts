import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/geoblock", async (_req, res) => {
  try {
    const response = await fetch("https://polymarket.com/api/geoblock");

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Failed to fetch Polymarket geoblock status",
      });
    }

    const data = await response.json();
    return res.json(data);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
