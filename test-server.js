import express from "express";
import multer from "multer";

const app = express();
const upload = multer();

app.post("/upload", upload.single("fileToUpload"), async (req, res) => {
  const formData = new FormData();
  formData.append("reqType", "fileupload");
  formData.append("fileToUpload", new Blob([req.file.buffer], { type: req.file.mimetype }), req.file.originalname);

  try {
    const response = await fetch("https://catbox.moe/user/api.php", {
      method: "POST",
      body: formData,
    });
    const text = await response.text();
    console.log("Result:", text);
    res.send(text);
  } catch (e) {
    console.error(e);
    res.status(500).send(e.message);
  }
});

app.listen(3001, () => console.log("running"));
