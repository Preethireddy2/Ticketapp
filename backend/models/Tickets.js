const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:{
        type:String
    },

    priority:{
        type:String
    },

    status:{
        type:String,
        default:"Open"
    },

    createdby:{
        type:String
    },

    deleted:{
        type:Boolean,
        default:false
    }

});


module.exports = mongoose.model('Ticket',ticketSchema);