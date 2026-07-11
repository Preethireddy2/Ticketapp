const express = require('express');
const Ticket = require('../models/Tickets');

const router = express.Router();


// CREATE
router.post('/',async(req,res)=>{
    try{

        const ticket = new Ticket(req.body);
        await ticket.save();

        res.status(201).json(ticket);

    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});



// GET ACTIVE TICKETS
router.get('/',async(req,res)=>{
    try{

        const tickets = await Ticket.find({
            deleted:false
        });

        res.json(tickets);

    }
    catch(err){
        res.status(500).json({error:err.message});
    }
});




// GET DELETED TICKETS
router.get('/deleted',async(req,res)=>{
    try{

        const tickets = await Ticket.find({
            deleted:true
        });

        res.json(tickets);

    }
    catch(err){
        res.status(500).json({error:err.message});
    }
});





// UPDATE STATUS
router.put('/:id',async(req,res)=>{
    try{

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            {
                status:req.body.status
            },
            {
                new:true
            }
        );

        res.json(ticket);

    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});






// SOFT DELETE
router.delete('/:id',async(req,res)=>{
    try{

        await Ticket.findByIdAndUpdate(
            req.params.id,
            {
                deleted:true
            }
        );


        res.json({
            message:"Moved to recycle bin"
        });

    }
    catch(err){
        res.status(400).json({error:err.message});
    }
});






// RESTORE TICKET
router.put('/restore/:id',async(req,res)=>{

    try{

        const ticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            {
                deleted:false
            },
            {
                new:true
            }
        );


        res.json(ticket);

    }
    catch(err){
        res.status(400).json({error:err.message});
    }

});



module.exports = router;