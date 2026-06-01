const express = require('express');
const methodOverride = require('method-override');

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

app.use(methodOverride('_method'));

const equiposRoutes = require('./routes/equiposRoutes');

app.use('/equipos', equiposRoutes);

app.get('/', (req, res) => {
    res.redirect('/equipos');
});

app.listen(3000, () => {
    console.log('Servidor ejecutándose en http://localhost:3000');
});