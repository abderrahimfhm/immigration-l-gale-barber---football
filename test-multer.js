import express from "express";
import multer from "multer";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.post("/test", upload.single("image"), (req, res) => {
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  console.error("Express error:", err);
  res.status(500).json({ error: err.message });
});

app.listen(3002, () => console.log("running"));
