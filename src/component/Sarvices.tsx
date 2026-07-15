import {
    FaDog,
    FaStethoscope,
    FaHome,
    FaHandsHelping,
} from "react-icons/fa";

const services = [
    {
        id: 1,
        icon: <FaDog />,
        title: "Pet Adoption",
        description:
            "Find your perfect furry companion from our trusted adoption network.",
    },
    {
        id: 2,
        icon: <FaStethoscope />,
        title: "Health Check",
        description:
            "Every pet receives a complete veterinary health examination.",
    },
    {
        id: 3,
        icon: <FaHome />,
        title: "Safe Rehoming",
        description:
            "Helping pets find safe, loving, and permanent homes.",
    },
    {
        id: 4,
        icon: <FaHandsHelping />,
        title: "24/7 Support",
        description:
            "Our team is always ready to guide you before and after adoption.",
    },
];

const Services = () => {
    return (
        <section className="py-20 bg-yellow-50">
            <div className="max-w-7xl mx-auto px-5">

                <div className="text-center mb-14">
                    <h2 className="text-4xl font-bold text-gray-800">
                        Our <span className="text-amber-500">Services</span>
                    </h2>

                    <p className="mt-4 max-w-2xl mx-auto text-gray-600">
                        We provide everything you need to make pet adoption simple,
                        safe, and full of love.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group rounded-2xl border border-yellow-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-amber-400 hover:shadow-xl"
                        >
                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100 text-3xl text-amber-500 transition-all duration-300 group-hover:bg-amber-400 group-hover:text-white">
                                {service.icon}
                            </div>

                            <h3 className="mb-3 text-xl font-semibold text-gray-800">
                                {service.title}
                            </h3>

                            <p className="leading-7 text-gray-600">
                                {service.description}
                            </p>

                            <button className="mt-6 font-semibold text-amber-500 transition hover:text-amber-600">
                                Learn More →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;