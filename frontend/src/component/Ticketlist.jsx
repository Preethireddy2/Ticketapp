import React, { useState, useEffect } from "react";
import axios from "axios";

function TicketList() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = () => {
    axios
      .get("http://localhost:5000/api/tickets")
      .then((res) => {
        console.log(res.data);
        setTickets(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Error fetching data");
      });
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/tickets/${id}`, {
        status,
      });

      fetchTickets();
    } catch (error) {
      console.log(error);
      alert("Error updating status");
    }
  };

  const deleteTicket = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);

      fetchTickets();
    } catch (error) {
      console.log(error);
      alert("Error deleting ticket");
    }
  };

  return (
    <div>
      <h2>Tickets</h2>

      {tickets.length === 0 ? (
        <p>No Tickets Found</p>
      ) : (
        tickets.map((ticket) => (
          <div key={ticket._id} className="ticket-card">
            <h3>{ticket.title}</h3>
            <p><b>Description:</b> {ticket.description}</p>
            <p><b>Priority:</b> {ticket.priority}</p>
            <p><b>Status:</b>
            <span
                className={`status-badge ${
                  ticket.status === "Open"? "status-open"
                    : ticket.status === "In Progress"? "status-in-progress"
                    : "status-resolved"}`}>
                {" "}
                {ticket.status}
              </span>
            </p>

            <p><b>Created By:</b> {ticket.createdby}</p>

            <div className="ticket-buttons"><button onClick={() =>updateStatus(ticket._id, "In Progress")}>In Progress</button>
              <button onClick={() =>updateStatus(ticket._id, "Resolved")}>Resolved</button>
              <button className="delete-btn"onClick={() => deleteTicket(ticket._id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TicketList;