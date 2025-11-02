import React from "react";

const instructors = [
  {
    name: "Mr Rakesh Roshan",
    specialization: "Quantitative Aptitude & Logical Reasoning Master Trainer",
    description:
      "Expert in Quantitative Aptitude and Logical Reasoning. Known for making complex concepts clear and practical. Helped 3,000+ students achieve their dream college admissions.",
    photo: "/Rakeshsir.jpg",
    experience:
      "12+ years of mentoring and transforming success for students. Renowned for results-driven methods and approachable teaching.",
  },
  {
    name: "Mr Saurabh Sharma",
    specialization: "GK, GS & Verbal Trainer",
    description:
      "Specialist in General Knowledge, General Studies, and Verbal Ability. Makes tough topics easy with real-life examples and engaging sessions.",
    photo: "SaurabhRDsir.jpg",
    experience:
      "8+ years of helping students crack competitive exams. Famous for his current affairs insights and clear guidance.",
  },
];

function InstructorCard({ instructor }) {
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md border border-green-100 overflow-hidden mb-9 max-w-4xl mx-auto">
      {/* Photo */}
      <div className="flex-shrink-0 bg-green-50 flex items-center justify-center md:w-72 md:h-[360px]">
        <img
          src={instructor.photo}
          alt={instructor.name}
          className="w-5/6 h-5/6 object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center p-8 flex-1">
        <div className="text-green-600 uppercase font-semibold tracking-widest mb-2 text-sm md:text-base">
          {instructor.specialization}
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-green-900 mb-2 leading-tight">
          {instructor.name}
        </h2>
        <p className="text-gray-700 text-base md:text-lg font-medium mb-5 leading-relaxed">
          {instructor.description}
        </p>
        <blockquote className="bg-green-100 border-l-4 border-green-600 rounded-lg p-4 italic text-green-700 font-semibold shadow-sm max-w-xl">
          {instructor.experience}
        </blockquote>
      </div>
    </div>
  );
}

export default function InstructorsPage() {
  return (
    <div className="min-h-screen bg-green-50 py-12 font-sans">
      <div className="max-w-5xl mx-auto px-5">
        <h1 className="text-green-900 font-extrabold text-4xl md:text-5xl mb-12 tracking-tight">
          Meet Our Expert Instructors
        </h1>

        {instructors.map((instructor, idx) => (
          <InstructorCard key={idx} instructor={instructor} />
        ))}
      </div>
    </div>
  );
}
