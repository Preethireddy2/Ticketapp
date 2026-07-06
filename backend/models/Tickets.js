const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
title:{type:String,required:true},
description:{type:String},
title:{type:String},
description:{type:String},
priority:{type:String},
status:{type:String},
createdby:{type:String}
})
module.exports=mongoose.model('Ticket',ticketSchema);
