import { useState } from "react";
import "./Contact.css";


function Contact() {
    const [formData, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });
    const handleChange = (e) => {
        setForm({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Message Sent!")
    };
    return (
        <section className="contact" id="contact">
            <h2>Contact Me</h2>
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
                <input email="email" placeholder="Email" value={formData.email} onChange={handleChange} />
                <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} />
                <button type="submit">Send</button>
            </form>
        </section>
    );
}
export default Contact;