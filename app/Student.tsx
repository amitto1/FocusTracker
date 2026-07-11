
function Student(props) {
    return (
        <div>
            <h1>Student No : {props.details}</h1>
            <hr />
            <ul>
                <li>Name : {props.name}</li>
                <li>Class : {props.class}</li>
                <li>Roll : {props.roll}</li>
            </ul>
        </div>
    );
}

export default Student