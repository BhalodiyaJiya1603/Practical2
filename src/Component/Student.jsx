import React from "react";

function Student(props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-2xl hover:-translate-y-1 transition duration-300">
      
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-5">
        Student Information
      </h2>

      <div className="space-y-3 text-gray-700">
        <p>
          <strong className="text-gray-900">Name:</strong>{" "}
          {props.name}
        </p>

        <p>
          <strong className="text-gray-900">Roll No:</strong>{" "}
          {props.rollNo}
        </p>

        <p>
          <strong className="text-gray-900">Course:</strong>{" "}
          {props.course}
        </p>

        <p>
          <strong className="text-gray-900">Marks:</strong>{" "}
          <span className="font-bold text-green-600">
            {props.marks}
          </span>
        </p>
      </div>

    </div>
  );
}

export default Student;
