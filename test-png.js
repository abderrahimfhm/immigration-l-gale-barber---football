import fs from 'fs';

async function test() {
  try {
    const formData = new FormData();
    // Create a fake PNG
    const pngMagic = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
    formData.append('image', new Blob([pngMagic], { type: 'image/png' }), 'test.png');

    const res = await fetch('http://localhost:3000/api/upload', {
      method: 'POST',
      body: formData
    });
    const text = await res.text();
    console.log('Status:', res.status);
    console.log('Result:', text);
  } catch (e) {
    console.error(e);
  }
}

test();
