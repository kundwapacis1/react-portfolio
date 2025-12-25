import { useState } from "react";


import "./Navbar.css";

function Navbar() {
    const [open, setOpen]  = useState(false);

    return (
        <header className="navbar">
            <h1 className="logo">Pacis.dev</h1>
            <button className="menu-btn" onClick={() => setOpen(!open)}>
                🔽
            </button>
            <nav className={open ? "nav open" : "nav"}>
                <a href="#home" onClick={() => setOpen(false)}>Home</a>
                <a href="#about" onClick={() => setOpen(false)}>About</a>
                <a href="#skills" onClick={() => setOpen(false)}>Skills</a>
                <a href="#projects" onClick={() => setOpen(false)}>Projects</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    );
}
export default Navbar;