import { Link } from "react-router-dom";
import data from "../data/data";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">

      <h2 className="text-2xl font-bold">
        {data.name}
      </h2>

      <div className="space-x-6">

        <Link to="/about" className="hover:underline">
          About
        </Link>

        <Link to="/contact" className="hover:underline">
          Contact
        </Link>

      </div>

      <p>{data.tag}</p>

    </nav>
  );
}

export default Navbar;