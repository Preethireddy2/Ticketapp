const express=require('express');
const Ticket=require('../models/Tickets');
const router=express.Router();

router.post('/',async(req,res)=>{
    try{
        const ticket=new Ticket(req.body);
        await ticket.save();
        res.status(201).json(ticket);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

router.get('/',async(req,res)=>{
    const tickets=await Ticket.find();
    res.json(tickets)
});

const deleteTicket = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/tickets/${id}`);
    fetchTickets();
  } catch (error) {
    console.log(error);
    alert("Error deleting ticket");
  }
};
module.exports=router;