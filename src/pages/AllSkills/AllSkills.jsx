import { useEffect, useState } from "react";
import SkillCard from "../../components/SkillCard";
import { FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";

const AllSkills = () => {
    const [skills, setSkills] = useState([]);
    const [filteredSkills, setFilteredSkills] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortOrder, setSortOrder] = useState("asc");
    const [sortBy, setSortBy] = useState("name");

    useEffect(() => {
        fetch("/skills.json")
            .then((res) => res.json())
            .then((data) => {
                setSkills(data);
                setFilteredSkills(data);
            })
            .catch((err) => console.error("Error loading skill data:", err));
    }, []);

    // Get unique categories
    const categories = ["All", ...new Set(skills.map((skill) => skill.category))];

    // Filter and sort skills
    useEffect(() => {
        let result = [...skills];

        // Filter by search term
        if (searchTerm) {
            result = result.filter((skill) =>
                skill.skillName.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory !== "All") {
            result = result.filter((skill) => skill.category === selectedCategory);
        }

        // Sort
        result.sort((a, b) => {
            let compareValue = 0;
            if (sortBy === "name") {
                compareValue = a.skillName.localeCompare(b.skillName);
            } else if (sortBy === "price") {
                compareValue = a.price - b.price;
            } else if (sortBy === "rating") {
                compareValue = a.rating - b.rating;
            }
            return sortOrder === "asc" ? compareValue : -compareValue;
        });

        setFilteredSkills(result);
    }, [skills, searchTerm, selectedCategory, sortOrder, sortBy]);

    const toggleSortOrder = () => {
        setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    };

    if (skills.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center py-20 text-gray-600">Loading skills...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-100">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold mb-4">All Skills</h1>
                    <p className="text-lg text-gray-600">
                        Explore all available skills and find the perfect match for your learning journey
                    </p>
                </div>

                {/* Filters and Search */}
                <div className="bg-base-200 p-6 rounded-lg mb-8 space-y-4">
                    {/* Search Bar */}
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                        <input
                            type="text"
                            placeholder="Search skills..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input input-bordered w-full md:w-96"
                        />
                    </div>

                    {/* Filters Row */}
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        {/* Category Filter */}
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <label className="font-semibold">Category:</label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="select select-bordered w-full md:w-auto"
                            >
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Controls */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="flex items-center gap-2">
                                <label className="font-semibold">Sort by:</label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="select select-bordered"
                                >
                                    <option value="name">Name</option>
                                    <option value="price">Price</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>

                            <button
                                onClick={toggleSortOrder}
                                className="btn btn-outline gap-2"
                                title={sortOrder === "asc" ? "Ascending" : "Descending"}
                            >
                                {sortOrder === "asc" ? (
                                    <>
                                        <FaSortAmountUp /> Asc
                                    </>
                                ) : (
                                    <>
                                        <FaSortAmountDown /> Desc
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-6 text-gray-600">
                    Showing {filteredSkills.length} of {skills.length} skills
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredSkills.length > 0 ? (
                        filteredSkills.map((skill) => (
                            <div key={skill.skillId} data-aos="fade-up">
                                <SkillCard skill={skill} />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20">
                            <p className="text-xl text-gray-500">No skills found matching your criteria.</p>
                            <button
                                onClick={() => {
                                    setSearchTerm("");
                                    setSelectedCategory("All");
                                }}
                                className="btn btn-primary mt-4"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AllSkills;
