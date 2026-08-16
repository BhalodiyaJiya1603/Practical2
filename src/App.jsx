import React from "react";
import Student from "./Component/Student";

import student1 from "./assets/student1.jpg";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.jpg";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100
                    via-pink-100 to-purple-200 py-12 px-6">

      {/* Heading */}
      <div className="text-center mb-12">

        <span className="inline-block px-5 py-2 rounded-full
                         bg-white shadow-md text-pink-500
                         font-semibold text-sm mb-4">
          🎓 BCA STUDENTS
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Student <span className="text-pink-500">Profiles</span>
        </h1>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2
                      lg:grid-cols-3 gap-8">

        <Student
          image={student1}
          name="Dhaval Bhalodiya"
          rollNo="101"
          course="BCA"
          marks="92"
        />

        <Student
          image={student2}
          name="Misha Patel"
          rollNo="102"
          course="BCA"
          marks="86"
        />

        <Student
          image={student3}
          name="Jay Shah"
          rollNo="103"
          course="BCA"
          marks="95"
        />

      </div>

    </div>
  );
}

export default App;