import { useEffect, useState } from "react";
import SkillCard from "../../components/SkillCard";

const PopularSkills = () => {
  const [skills, setSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error loading skill data:", err));
  }, []);

  const filteredSkills = skills.filter((skill) =>
    skill.skillName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (skills.length === 0) {
    return (
      <div className="text-center py-20 text-gray-600">Loading skills...</div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-semibold ml-2">Popular Skills</h2>
        <input
          type="text"
          placeholder="Search skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill) => (
            <div key={skill.skillId} data-aos="zoom-in" data-aos-delay="200">
              <SkillCard skill={skill} />
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            No skills found.
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularSkills;
