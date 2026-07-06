import { useState } from "react";
import axios from "axios";

function TicketForm() {

    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: '',
        createdby: ''
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/tickets', form);
            alert("Ticket Craeted");
            setForm({
                title: '',
                description: '',
                priority: '',
                status:'',
                createdby: ''
            });

        } catch (error) {
            alert("Error fetching Ticket");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">

                <label>Title</label>
                <input type="text" id="title" name="title" value={form.title} onChange={handleChange} />
                <br /><br />

                <label className="form-group label">Description:</label>
                <input type="text" id="description" name="description" value={form.description} onChange={handleChange}/>
                <br /><br />

                <label className="form-group label">Priority:</label>
                <select
                    name="priority" value={form.priority} onChange={handleChange}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <br /><br />

                <label>Status:</label>
                <input type="text"  name="status" value={form.status} onChange={handleChange}/>
                <br></br><br></br>

                <label>Created By:</label>
                <input type="text"  name="createdby" value={form.createdby} onChange={handleChange}/>
                <br /><br />

                <button type="submit">Create Ticket</button>

            </div>
        </form>
    );
}

export default TicketForm;