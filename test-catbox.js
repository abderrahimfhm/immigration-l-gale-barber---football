import fs from 'fs';

async function test() {
  const formData = new FormData();
  formData.append('reqType', 'fileupload');
  formData.append('fileToUpload', new Blob(['test content'], { type: 'text/plain' }), 'test.txt');

  try {
    const res = await fetch('https://catbox.moe/user/api.php', {
      method: 'POST',
      body: formData
    });
    const text = await res.text();
    console.log('Result:', text);
  } catch (e) {
    console.error(e);
  }
}

test();
