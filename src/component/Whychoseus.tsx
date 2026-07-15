import { FaShieldDog, FaHouseUser, FaUserShield } from "react-icons/fa6";
import { MdVaccines } from "react-icons/md";

const features = [
    {
        id: 1,
        icon: <FaShieldDog className="text-5xl text-amber-500" />,
        title: "Healthy Pets",
        description:
            "Every pet undergoes a complete health check before being listed for adoption.",
    },
    {
        id: 2,
        icon: <MdVaccines className="text-5xl text-amber-500" />,
        title: "Vaccinated",
        description:
            "All pets are vaccinated and receive proper medical care before adoption.",
    },
    {
        id: 3,
        icon: <FaUserShield className="text-5xl text-amber-500" />,
        title: "Trusted Adoption",
        description:
            "Our verification process ensures safe and secure adoptions for both pets and adopters.",
    },
    {
        id: 4,
        icon: <FaHouseUser className="text-5xl text-amber-500" />,
        title: "Forever Homes",
        description:
            "We help rescued animals find loving families and permanent homes.",
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-amber-50">
            <div className="max-w-7xl mx-auto px-5">
                {/* Heading */}
                <div className="text-center mb-14">
                    <h2 className="text-4xl font-bold text-gray-800">
                        Why Choose <span className="text-amber-500">Us?</span>
                    </h2>

                    <p className="mt-4 max-w-2xl mx-auto text-gray-600">
                        We connect loving families with rescued pets through a safe,
                        transparent, and trusted adoption process.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="group rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
                        >
                            {/* Icon */}
                            <div className="mb-6 flex justify-center">
                                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-100 transition-all duration-300 group-hover:bg-amber-400">
                                    <div className="text-amber-500 transition-colors duration-300 group-hover:text-white">
                                        {feature.icon}
                                    </div>
                                </div>
                            </div>

                            <h3 className="mb-3 text-xl font-bold text-gray-800">
                                {feature.title}
                            </h3>

                            <p className="leading-7 text-gray-600">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;