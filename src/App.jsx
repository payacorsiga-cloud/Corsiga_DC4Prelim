import Header from "./Header";
import StudentCard from "./StudentCard";
import AttendanceCounter from "./AttendanceCounter";

function App() {
  const students = [
    {
      name: "Omus Matt",
      age: 20,
      course: "BSIT",
      isRegular: true,
    },
    {
      name: "gudepiyoo",
      age: 21,
      course: "BSIT",
      isRegular: false,
    },
    { name: "MeowkMeowk",
      age: 22,
      course: "BSIT",
      isRegular: true,
    },
   
  ];

  return (
    <>
      <Header />

      <h2>Student List</h2>

      {students.map((student, index) => (
        <StudentCard
          name={students.name}
          age={student.age}
          course={student.course}
          isRegular={student.isRegular}
        />
      ))}

      <AttendanceCounter />
    </>
  );
}

export default App;