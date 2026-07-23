const urls = [
  'https://siriuscrm.com.br',
  'https://polarisia.com.br',
  'https://tapepro.roilabs.com.br',
  'https://github.com/JeanZorzetti/sofia-ia',
  'https://github.com/JeanZorzetti/roilabs',
  'https://github.com/JeanZorzetti/sirius',
  'https://github.com/JeanZorzetti/cannibal_scan',
  'https://github.com/JeanZorzetti/sem-swarm',
  'https://github.com/JeanZorzetti/meridian',
  'https://github.com/JeanZorzetti',
  'https://www.linkedin.com/in/jean-zorzetti-772742239/',
];

async function checkUrl(url) {
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (res.status === 405) {
      res = await fetch(url, { method: 'GET', redirect: 'follow' });
    }
    return { url, ok: res.ok, status: res.status };
  } catch (err) {
    return { url, ok: false, status: String(err) };
  }
}

const results = await Promise.all(urls.map(checkUrl));
for (const r of results) {
  console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.status}  ${r.url}`);
}

const broken = results.filter((r) => !r.ok);
if (broken.length) {
  console.error(`\n${broken.length} broken link(s).`);
  process.exit(1);
}
console.log(`\nAll ${results.length} links OK.`);
