const express = require('express');
const path = require('path');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Parse HTML form bodies
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/', itemRoutes);

app.listen(PORT, () => {
  console.log(`Node.js MVC server running at http://localhost:${PORT}`);
});