const db = require('../config/mongoose');
const Dashboard = require('../models/dashboard');
const User = require('../models/register');

module.exports.dashboard = function(req, res){
    Dashboard.find({})
    .then(function(data){
        return res.render('dashboard', {
            title: "Dashboard",
            dashboard: data
        });
    })
    .catch(function(err){
        console.log('Error', err);
        return res.status(500).send("Error loading dashboard");
    });
}