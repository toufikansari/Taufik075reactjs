import { Link } from "react-router-dom";
import data from "../data/data";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">

      <h2 className="text-xl font-bold">
        {data.name}
      </h2>

      <div className="space-x-5">

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </div>

      <h3>{data.tag}</h3>

    </nav>
  );
}

export default Navbar;