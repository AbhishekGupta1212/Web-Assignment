"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
      Object.keys(data).forEach((key) => {
    if (key === "image") {
      // ✅ pick the first file from FileList
      formData.append("image", data.image[0]);
    } else {
      formData.append(key, data[key]);
    }
  })

    const res = await fetch("/api/schools/add", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    setMessage(result.message || result.error);
  };

  return (
  <div className="min-h-screen flex justify-center items-center bg-gray-50 px-4 py-8">
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg"
  >
    <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
      Add School
    </h2>

    {/* School Name */}
    <div className="mb-4">
      <input
        {...register("name", { required: true })}
        placeholder="School Name"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {errors.name && (
        <p className="text-sm text-red-500 mt-1">Name is required</p>
      )}
    </div>

    {/* Address */}
    <div className="mb-4">
      <input
        {...register("address", { required: true })}
        placeholder="Address"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* City */}
    <div className="mb-4">
      <input
        {...register("city", { required: true })}
        placeholder="City"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* State */}
    <div className="mb-4">
      <input
        {...register("state", { required: true })}
        placeholder="State"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Contact */}
    <div className="mb-4">
      <input
        type="number"
        {...register("contact", { required: true })}
        placeholder="Contact"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        
      />
    </div>

    {/* Email */}
    <div className="mb-4">
      <input
        type="email"
        {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })}
        placeholder="Email"
        className="w-full p-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Upload Image */}
    <div className="mb-6">
      <input
        type="file"
        {...register("image", { required: true })}
        className="w-full p-2 text-gray-700 border rounded-lg bg-gray-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Submit Button */}
    <button
      type="submit"
      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition duration-300"
    >
      Submit
    </button>

    {message && (
      <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
    )}
  </form>
</div>

  );
}
