async function test() {
  try {
    const formData = new FormData();
    formData.append("reqtype", "fileupload");
    formData.append("fileToUpload", new Blob([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])], { type: "image/png" }), "test.png");

    const response = await fetch("https://catbox.moe/user/api.php", {
      method: "POST",
      body: formData,
    });
    console.log(response.status, response.statusText);
    console.log(await response.text());
  } catch (e) {
    console.error(e);
  }
}

test();
