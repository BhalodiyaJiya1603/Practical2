import React from "react";

function Student({ image, name, rollNo, course, marks }) {
  return (
    <div className="group w-full max-w-md mx-auto">

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden
                      border border-gray-200
                      hover:shadow-2xl transition-all duration-500">

        {/* Top Section */}
        <div className="relative bg-gradient-to-r from-orange-400 to-pink-500
                        h-32">

          <div className="absolute top-4 left-5">
            <p className="text-white text-sm font-medium">
              STUDENT CARD
            </p>

            <h3 className="text-white text-2xl font-extrabold">
              PROFILE
            </h3>
          </div>

          <div className="absolute -right-10 -top-10
                          w-32 h-32 rounded-full bg-white/10">
          </div>

          <div className="absolute right-10 bottom-5
                          w-12 h-12 rounded-full bg-white/10">
          </div>
        </div>

        {/* Image */}
        <div className="relative flex justify-center">
          <div className="absolute -top-14">
            <img
              src={image}
              alt={name}
              className="w-28 h-28 rounded-full object-cover
                         border-4 border-white shadow-xl
                         group-hover:scale-110 transition duration-500"
            />
          </div>
        </div>

        {/* Student Name */}
        <div className="pt-20 text-center px-5">
          <h2 className="text-2xl font-bold text-gray-800">
            {name}
          </h2>

          <p className="text-pink-500 font-medium text-sm mt-1">
            Computer Application Student
          </p>
        </div>

        {/* Information */}
        <div className="p-6">

          <div className="grid grid-cols-2 gap-4">

            {/* Roll Number */}
            <div className="bg-orange-50 rounded-xl p-4 text-center
                            border border-orange-100">
              <div className="text-2xl mb-1">🔢</div>

              <p className="text-xs text-gray-500">
                Roll Number
              </p>

              <p className="font-bold text-orange-600">
                {rollNo}
              </p>
            </div>

            {/* Course */}
            <div className="bg-pink-50 rounded-xl p-4 text-center
                            border border-pink-100">
              <div className="text-2xl mb-1">🎓</div>

              <p className="text-xs text-gray-500">
                Course
              </p>

              <p className="font-bold text-pink-600">
                {course}
              </p>
            </div>

          </div>

          {/* Marks */}
          <div className="mt-4 bg-gray-50 rounded-xl p-5">

            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-gray-500">
                  Academic Performance
                </p>

                <p className="text-lg font-bold text-gray-800">
                  Total Marks
                </p>
              </div>

              <div className="text-3xl font-extrabold text-green-500">
                {marks}%
              </div>

            </div>

            {/* Progress */}
            <div className="mt-4 h-3 bg-gray-200 rounded-full">
              <div
                className="h-3 rounded-full bg-gradient-to-r
                           from-green-400 to-emerald-500"
                style={{ width: `${marks}%` }}
              ></div>
            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-between items-center mt-5">

            <span className="text-xs text-gray-400">
              Student ID: ST-{rollNo}
            </span>

            <span className="px-3 py-1 rounded-full
                             bg-green-100 text-green-600
                             text-xs font-bold">
              Excellent
            </span>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Student;