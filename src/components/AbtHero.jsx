import data from "../data/data";
import profile from "../assets/profile.jpeg";

function AbtHero() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        
        <img
          src={profile}
          alt="Profile"
          className="w-44 h-44 rounded-lg object-cover"
        />

        <div>
          <h1 className="text-3xl font-bold text-blue-600 mb-3">
            About Me
          </h1>

          <h2 className="text-xl font-semibold mb-2">
            {data.name}
          </h2>

          <p className="text-gray-600 leading-7">
            {data.fullBio}
          </p>
        </div>

      </div>
    </div>
  );
}

export default AbtHero;