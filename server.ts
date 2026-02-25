import express from "express";
import { createServer as createViteServer } from "vite";
import multer from "multer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use multer for multipart/form-data parsing
  const upload = multer({ storage: multer.memoryStorage() });

  // API route to upload image to catbox.moe
  app.post("/api/upload", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image provided" });
      }

      const formData = new FormData();
      formData.append("reqtype", "fileupload");
      formData.append("fileToUpload", new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname || "upload.png");

      const response = await fetch("https://catbox.moe/user/api.php", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error("Catbox error response:", errText);
        throw new Error(`Catbox API error: ${response.statusText}`);
      }

      const fileUrl = await response.text();
      
      // Return the public URL
      res.json({ url: fileUrl });
    } catch (error: any) {
      console.error("Upload error:", error);
      res.status(500).json({ error: error.message || "Failed to upload image" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
