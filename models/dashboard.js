const mongoose = require('mongoose');

function getMonth(monthNumber) {
    const monthsArr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return monthsArr[monthNumber];
}

function getCurrentTime() {
    const date = new Date();
    return date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds();
}

function getCurrentDate() {
    const date = new Date();
    return date.getDate() + " " + getMonth(date.getMonth()) + " " + date.getFullYear();
}

const dashboardSchema = mongoose.Schema({
    task: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    currenttime: {
        type: String,
        default: getCurrentTime
    },
    currentDate: { 
        type: String,
        default: getCurrentDate
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: false
    },
    categoryChoosed: {
        type: String,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    }
});

const Dashboard = mongoose.model('Dashboard', dashboardSchema);
module.exports = Dashboard;
