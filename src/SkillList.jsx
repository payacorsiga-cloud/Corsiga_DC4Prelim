function SkillList() {

    const skills = ['Gaming','Sport','Calesthenics','Sleep','Eat'];

    return (
        <div>
        <h2>'My Skills'</h2>
        <p>I know {skills.length} Skills</p> 
        <ul>
            <li>{skills[0]}</li>
            <li>{skills[1]}</li>
            <li>{skills[2]}</li>
            <li>{skills[3]}</li>
            <li>{skills[4]}</li>
        </ul>
        </div>
    )
}
export default SkillList