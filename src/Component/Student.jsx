import React from "react";

function Student(props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      {/* Student Image */}
      <img
        src={props.image}
        alt={props.name}
        className="w-full h-64 object-cover"
      />

      {/* Student Details */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Student Information
        </h2>

        <div className="space-y-3 text-gray-600">

          <p>
            <strong className="text-gray-800">Name:</strong>{" "}
            {props.name}
          </p>

          <p>
            <strong className="text-gray-800">Roll No:</strong>{" "}
            {props.rollNo}
          </p>

          <p>
            <strong className="text-gray-800">Course:</strong>{" "}
            {props.course}
          </p>

          <p>
            <strong className="text-gray-800">Marks:</strong>{" "}
            <span className="text-green-600 font-bold">
              {props.marks}
            </span>
          </p>

        </div>

       

      </div>
    </div>
  );
}

export default Student;