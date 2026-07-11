import {useState} from "react";
import axios from "axios";


function TicketForm(){

const [form,setForm]=useState({

title:"",
description:"",
priority:"",
status:"Open",
createdby:""

});



const handleChange=(e)=>{

setForm({
...form,
[e.target.name]:e.target.value
});

};



const handleSubmit=async(e)=>{

e.preventDefault();


try{

await axios.post(
"http://localhost:5001/api/tickets",
form
);


alert("Ticket Created");


setForm({

title:"",
description:"",
priority:"",
status:"Open",
createdby:""

});


}

catch(err){

alert("Error creating ticket");

}


};




return(

<form className="ticket-form" onSubmit={handleSubmit}>


<h2>Create Ticket </h2>


<input
placeholder="Title"
name="title"
value={form.title}
onChange={handleChange}
/>



<textarea
placeholder="Description"
name="description"
value={form.description}
onChange={handleChange}
/>




<select
name="priority"
value={form.priority}
onChange={handleChange}
>

<option>Select Priority</option>
<option>Low</option>
<option>Medium</option>
<option>High</option>

</select>



<select
name="status"
value={form.status}
onChange={handleChange}
>

<option>Open</option>
<option>In Progress</option>
<option>Resolved</option>

</select>




<input
placeholder="Created By"
name="createdby"
value={form.createdby}
onChange={handleChange}
/>

<button>
Create Ticket
</button>

</form>

)

}


export default TicketForm;