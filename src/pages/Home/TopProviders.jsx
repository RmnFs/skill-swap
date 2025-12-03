import { useEffect, useState } from "react";
import { FaRegStar } from "react-icons/fa";
const TopProviders = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => {

        const uniqueProviders = Array.from(
          new Map(data.map((item) => [item.providerName, item])).values()
        );


        const top = uniqueProviders
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 3);

        setProviders(top);
      });
  }, []);

  return (
    <section className="bg-base-300 py-16" data-aos="fade-right">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Top Rated Providers</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
          {providers.map((p) => (
            <div
              key={p.providerEmail}
              className="card bg-base-100 shadow-md"
              data-aos="zoom-in"
              data-aos-delay="150"
            >
              <figure className="h-44 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.providerName}
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h3 className="text-xl font-semibold">{p.providerName}</h3>
                <p className="text-sm ">{p.skillName}</p>
                <p className="text-primary font-semibold mt-1 flex items-center justify-center gap-1">
                  <FaRegStar />
                  {p.rating}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProviders;