import React from "react";
import Student from "./Component/Student";

import student1 from "./assets/student1.jpg";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.jpg";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
        Student Details
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <Student
          name="Rahul Kumar"
          rollNo="101"
          course="BCA"
          marks="85%"
          image={student1}
        />

        <Student
          name="Priya Singh"
          rollNo="102"
          course="BCA"
          marks="92%"
          image={student2}
        />

        <Student
          name="Amit Sharma"
          rollNo="103"
          course="BCA"
          marks="78%"
          image={student3}
        />

      </div>
    </div>
  );
}

export default App;