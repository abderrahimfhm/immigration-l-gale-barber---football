import fs from 'fs';

async function test() {
  try {
    const formData = new FormData();
    formData.append('image', new Blob(['test content'], { type: 'text/plain' }), 'test.txt');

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
