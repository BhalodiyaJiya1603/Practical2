import React from "react";
import Student from "./Component/Student"

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
        Student Details
      </h1>

      <div className="max-w-4xl mx-auto grid gap-6 md:grid-cols-3">
        <Student
          name="Rahul Kumar"
          rollNo="101"
          course="BCA"
          marks="85%"
        />

        <Student
          name="Priya Singh"
          rollNo="102"
          course="BCA"
          marks="92%"
        />

        <Student
          name="Amit Sharma"
          rollNo="103"
          course="BCA"
          marks="78%"
        />
      </div>
    </div>
  );
}

export default App;

