const express = require('express');
console.log('Express module loaded.'); // Debugging 1
const path = require('path');
console.log('Path module loaded.'); // Debugging 2

const app = express();
console.log('Express app initialized.'); // Debugging 3
const port = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, 'dist')));
console.log(`Serving static files from: ${path.join(__dirname, 'dist')}`); // Debugging 4

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  console.log('index.html served for route:', req.path); // Debugging 5 (ini akan muncul setelah berhasil diakses)
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`); // Debugging 6 (Ini yang ingin Anda lihat)
  console.log(`Node.js listening on actual port: ${port}`); // Tambahkan ini
});

https://env-0310640.user.cloudjkt02.com/
https://env-0310640.user.cloudjkt02.com/