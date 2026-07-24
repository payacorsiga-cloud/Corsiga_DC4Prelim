function Employee(props) {
    return (
        <div>
            <h2>Emplyoee Information</h2>
            <p>Name: {props.employeeName}</p>
            <p>Department: {props.department}</p>
            <p>Salary: {salary}</p>
        </div>
    );
}
export default Employee