import data from "../data/data";

function AbtHero() {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 my-6">

      <h1 className="text-3xl font-bold mb-4">
        About Me
      </h1>

      <p className="text-gray-700 leading-8">
        {data.fullBio}
      </p>

    </div>
  );
}

export default AbtHero;