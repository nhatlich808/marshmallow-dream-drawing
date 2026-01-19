const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// set views engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (js, css ...)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  const data = {
    title: 'NHAT - marshmallow dream drawing',
    message: 'Welcome to the website!',
    files: [
      {
        name: 'abc.jpg',
        mimeType: 'jpg'
      },
      {
        name: 'def.png',
        mimeType: 'png'
      }
    ]
  };
  res.render('index', data); // Pass the data object
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
