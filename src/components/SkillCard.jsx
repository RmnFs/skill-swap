import { Link } from "react-router";
import { FaRegStar } from "react-icons/fa";

const SkillCard = ({ skill }) => {
  const { skillId, skillName, image, price, rating, description } = skill;

  return (
    <Link
      to={`/skills/${skillId}`}
      className="group block transform transition-all duration-300 hover:scale-[1.03] hover:shadow-lg h-full"
      data-aos="zoom-in"
      data-aos-delay="150"
    >
      <div className="card bg-base-100 shadow-md border border-primary h-full flex flex-col">
        <figure className="h-48 overflow-hidden">
          <img
            src={image}
            alt={skillName}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </figure>

        <div className="card-body flex-grow flex flex-col">
          <h3 className="card-title text-lg sm:text-xl font-semibold">
            {skillName}
          </h3>

          <p className="text-sm text-gray-600 flex-grow line-clamp-2">
            {description}
          </p>

          <div className="space-y-1">
            <p className="text-sm text-gray-600">💰 ${price} per session</p>
            <p className="flex gap-1 items-center text-sm font-semibold text-primary">
              <FaRegStar /> {rating}
            </p>
          </div>

          <div className="card-actions justify-center mt-3">
            <button className="btn btn-primary btn-sm group-hover:scale-110 transition">
              See More
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default SkillCard;