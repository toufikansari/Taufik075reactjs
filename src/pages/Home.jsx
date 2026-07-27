import { Link } from "react-router-dom";
import data from "../data/data";

function Home() {
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center w-[400px]">

        <h1 className="text-3xl font-bold mb-3">
          Welcome
        </h1>

        <h2 className="text-xl font-semibold">
          Hi, I am {data.name}
        </h2>

        <p className="mt-4 text-gray-600">
          {data.shortBio}
        </p>

        <img
          src="https://i.pravatar.cc/250"
          alt="profile"
          className="w-40 h-40 rounded-full mx-auto mt-5"
        />

        <Link to="/about">
          <button className="bg-blue-600 text-white px-6 py-2 rounded mt-6 hover:bg-blue-700">
            Know More
          </button>
        </Link>

      </div>
    </div>
  );
}

export default Home;