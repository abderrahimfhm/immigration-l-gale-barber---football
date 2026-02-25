import fs from 'fs';

async function test() {
  try {
    const formData = new FormData();
    const largeBuffer = Buffer.alloc(2 * 1024 * 1024); // 2MB
    formData.append('image', new Blob([largeBuffer], { type: 'application/octet-stream' }), 'large.bin');

    const res = await fetch('http://localhost:3000/api/upload', {
      method: 'POST',
      body: formData
    });
    const text = await res.text();
    console.log('Status:', res.status);
    console.log('Result:', text.substring(0, 100));
  } catch (e) {
    console.error(e);
  }
}

test();
