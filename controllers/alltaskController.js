const db = require('../config/mongoose');
const Dashboard = require('../models/dashboard');
const User = require('../models/register');

module.exports.alltask = function(req, res){
    Dashboard.find({})
    .then(function(data){
        return res.render('alltask', {
            title: "All Tasks",
            dashboard: data
        });
    })
    .catch(function(err){
        console.log('Error', err);
        return res.status(500).send("Error loading tasks");
    });
}