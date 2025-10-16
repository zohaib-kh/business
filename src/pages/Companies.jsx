import { Link } from "react-router-dom";

const companies = [
  { name: "Swatii Tech", path: "/companies/swatii-tech", desc: "Tech solutions, AI/ML, Blockchain, Consulting" },
  { name: "Swatii Real Estate", path: "/companies/swatii-real-estate", desc: "Real estate development & property solutions" },
  { name: "Swatii Construction", path: "/companies/swatii-construction", desc: "Civil engineering & construction projects" },
];

export default function Companies() {
  return (
    <section className="py-12 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Our Companies
      </h2>

      <div className="grid gap-6 max-w-4xl mx-auto px-6 md:grid-cols-2 lg:grid-cols-3">
        {companies.map((company, index) => (
          <Link
            to={company.path}
            key={index}
            className="block bg-white p-6 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold text-blue-600">{company.name}</h3>
            <p className="text-gray-600 mt-2">{company.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
