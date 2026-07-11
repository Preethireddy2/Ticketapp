import React, { useState, useEffect } from "react";
import axios from "axios";

function TicketList() {

    const [tickets, setTickets] = useState([]);


    useEffect(() => {
        fetchTickets();
    }, []);


    const fetchTickets = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5001/api/tickets"
            );

            setTickets(res.data);

        }
        catch(error){

            console.log(error);
            alert("Error fetching data");

        }

    };



    const updateStatus = async (id, status) => {

        try {

            await axios.put(
                `http://localhost:5001/api/tickets/${id}`,
                {
                    status: status
                }
            );

            fetchTickets();

        }
        catch(error){

            console.log(error);
            alert("Error updating status");

        }

    };




    const deleteTicket = async (id) => {

        try {

            await axios.delete(
                `http://localhost:5001/api/tickets/${id}`
            );

            fetchTickets();

        }
        catch(error){

            console.log(error);
            alert("Error deleting ticket");

        }

    };




    return (

        <div className="tickets">


            <h2>Active Tickets</h2>



            {
                tickets.length === 0 ? (

                    <div className="no-ticket">

                        No tickets created yet 

                    </div>


                ) : (


                    tickets.map((ticket)=>(


                        <div className="card" key={ticket._id}>


                            <h3>
                                {ticket.title}
                            </h3>



                            <p>
                                {ticket.description}
                            </p>



                            <p>
                                <b>Priority:</b> {ticket.priority}
                            </p>



                            <p>
                                <b>Status:</b>
                            </p>


                            <span className="badge">

                                {ticket.status}

                            </span>



                            <p>
                                <b>Created By:</b> {ticket.createdby}
                            </p>




                            <div className="ticket-buttons">


                                <button
                                onClick={() =>
                                    updateStatus(
                                        ticket._id,
                                        "In Progress"
                                    )
                                }>
                                    In Progress
                                </button>




                                <button
                                onClick={() =>
                                    updateStatus(
                                        ticket._id,
                                        "Resolved"
                                    )
                                }>
                                    Resolved
                                </button>




                                <button
                                className="delete"
                                onClick={() =>
                                    deleteTicket(ticket._id)
                                }>
                                    Delete
                                </button>



                            </div>



                        </div>


                    ))


                )

            }



        </div>

    );

}


export default TicketList;