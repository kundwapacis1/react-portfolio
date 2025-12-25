import "./Skills.css";

function Skills(){
    const skills = ["javascript", "react", "Node.js", 
        "Express", "My sql"];
    return (
        <section className="skills" id="skills">
            <h2>Skills</h2>
            <ul>
                {skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
        </section>
    );
}
export default Skills;