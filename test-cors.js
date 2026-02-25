import fs from 'fs';

async function test() {
  try {
    const res = await fetch('https://catbox.moe/user/api.php', {
      method: 'OPTIONS',
      headers: {
        'Origin': 'http://localhost:3000',
        'Access-Control-Request-Method': 'POST'
      }
    });
    console.log('CORS headers:', res.headers.get('access-control-allow-origin'));
  } catch (e) {
    console.error(e);
  }
}

test();
