import { useState } from "react";
import Navbar from "../components/Navbar";
import data from "../data/data";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-lg mx-auto bg-white mt-10 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Contact Me
        </h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded mb-4"
            required
          />

          <button
            className="bg-blue-600 text-white w-full py-3 rounded hover:bg-blue-700"
          >
            Send
          </button>

        </form>

        {isSubmitted && (
          <div className="bg-green-100 mt-6 p-5 rounded text-center">
            <h2 className="text-xl font-bold text-green-700">
              Hello {form.name},
            </h2>

            <p className="mt-2">
              Your mail has been successfully sent.
            </p>

            <p className="mt-2">
              {data.name} will contact you soon!
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Contact;