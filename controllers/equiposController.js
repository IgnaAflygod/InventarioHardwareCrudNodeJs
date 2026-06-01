const Equipo = require('../models/equiposModel');

exports.index = (req, res) => {
    Equipo.getAll((err, results) => {
        if (err) throw err;

        res.render('index', {
            equipos: results
        });
    });
};

exports.create = (req, res) => {
    res.render('form', {
        equipo: null
    });
};

exports.store = (req, res) => {

    const data = {
        tipo_equipo: req.body.tipo_equipo,
        marca: req.body.marca,
        numero_serie: req.body.numero_serie,
        estado_operativo: req.body.estado_operativo
    };

    Equipo.create(data, (err) => {
        if (err) throw err;

        res.redirect('/equipos');
    });
};

exports.edit = (req, res) => {

    Equipo.getById(req.params.id, (err, results) => {

        if (err) throw err;

        res.render('form', {
            equipo: results[0]
        });
    });
};

exports.update = (req, res) => {

    const data = {
        tipo_equipo: req.body.tipo_equipo,
        marca: req.body.marca,
        numero_serie: req.body.numero_serie,
        estado_operativo: req.body.estado_operativo
    };

    Equipo.update(req.params.id, data, (err) => {

        if (err) throw err;

        res.redirect('/equipos');
    });
};

exports.delete = (req, res) => {

    Equipo.delete(req.params.id, (err) => {

        if (err) throw err;

        res.redirect('/equipos');
    });
};