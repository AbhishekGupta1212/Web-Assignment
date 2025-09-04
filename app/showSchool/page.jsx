"use client";
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/schools")
      .then((res) => res.json())
      .then((data) => setSchools(data));
  }, []);

  return (
   <div className="min-h-screen bg-gray-50 px-4 py-10">
  <h2 className="text-3xl font-semibold text-center text-gray-800 mb-10">
    Schools List
  </h2>

  <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
    {schools.map((school) => (
      <div
        key={school.id}
        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
      >
        <img
          src={school.image}
          alt={school.name}
          className="h-48 w-full object-cover"
        />
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {school.name}
          </h3>
          <p className="text-gray-600 text-sm">
            {school.address}, {school.city}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>

  );
}
