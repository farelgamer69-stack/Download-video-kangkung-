const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');

const app = express();
app.use(cors());

app.get('/video', (req, res) => {
  const url = req.query.url;
  if (!url) return res.send('URL kosong');

  res.setHeader(
    'Content-Disposition',
    'attachment; filename=video.mp4'
  );

  exec(`yt-dlp -f mp4 "${url}" -o -`, { maxBuffer: 1024 * 1024 * 100 }, (err, stdout) => {
    if (err) return res.send('Gagal download');
    res.send(stdout);
  });
});

app.get('/audio', (req, res) => {
  const url = req.query.url;
  if (!url) return res.send('URL kosong');

  res.setHeader(
    'Content-Disposition',
    'attachment; filename=audio.mp3'
  );

  exec(`yt-dlp -x --audio-format mp3 "${url}" -o -`, { maxBuffer: 1024 * 1024 * 100 }, (err, stdout) => {
    if (err) return res.send('Gagal download');
    res.send(stdout);
  });
});

app.listen(3000, () => console.log('Server jalan'));
