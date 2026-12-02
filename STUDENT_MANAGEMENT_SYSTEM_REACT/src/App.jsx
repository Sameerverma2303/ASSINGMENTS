import { useState } from 'react';
import StudentCard from './StudentCard.jsx';
import './App.css';

const INITIAL_STUDENTS = [
  { id: 1, name: 'Rahul', age: 22, course: 'Java' },
  { id: 2, name: 'Priya', age: 21, course: 'React' },
];

const COURSE_OPTIONS = ['Java', 'React', 'Python'];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const parsedAge = Number(age);

    if (!trimmedName || !Number.isFinite(parsedAge) || parsedAge <= 0) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: trimmedName,
      age: parsedAge,
      course,
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);
    setName('');
    setAge('');
    setCourse(COURSE_OPTIONS[0]);
  };

  return (
    <main className="page-wrapper">
      <section className="sms-container">
        <header className="sms-header">
          <h1>Student Management System</h1>
          <p className="subtitle">
            Illustrative working example of the expected functionality.
          </p>
        </header>

        <section className="form-section">
          <h2>Add New Student</h2>
          <form className="student-form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control"
              placeholder="Enter student name"
              aria-label="Student Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <input
              type="number"
              className="form-control"
              placeholder="Enter age"
              aria-label="Age"
              min="1"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              required
            />

            <select
              className="form-control"
              aria-label="Course"
              value={course}
              onChange={(event) => setCourse(event.target.value)}
            >
              {COURSE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>

            <button type="submit" className="submit-btn">
              Add Student
            </button>
          </form>
        </section>

        <section className="list-section">
          <h2>Student List ({students.length})</h2>
          <div className="student-list">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                age={student.age}
                course={student.course}
              />
            ))}
          </div>
          <p className="footer-note">
            Try adding a student to see how the list updates dynamically.
          </p>
        </section>
      </section>
    </main>
  );
}

export default App;
