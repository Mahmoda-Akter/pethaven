import { FaPaw, FaHeart, FaHome, FaShieldAlt } from "react-icons/fa";

export default function AboutUs() {
    return (
        <div className="bg-gradient-to-b from-orange-50 to-pink-50 min-h-screen">

            {/* Hero */}
            <section className="bg-gradient-to-r from-orange-500 to-pink-500 text-white py-20 px-6">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-bold">
                        About PetHeaven
                    </h1>
                    <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                        Giving every pet a chance to find a loving forever home.
                    </p>
                </div>
            </section>

            {/* About */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-10 items-center">

                    <img
                        src="https://images.unsplash.com/photo-1517849845537-4d257902454a?w=700"
                        alt="Pet"
                        className="rounded-2xl shadow-xl w-full h-80 object-cover"
                    />

                    <div>
                        <h2 className="text-3xl font-bold text-orange-600 mb-4">
                            Who We Are
                        </h2>

                        <p className="text-gray-600 leading-8">
                            PetHeaven is a pet adoption platform that connects loving
                            families with pets waiting for a forever home. Our goal is to
                            make pet adoption simple, safe, and joyful.
                        </p>

                        <button className="btn btn-warning mt-6 text-white">
                            Learn More
                        </button>
                    </div>

                </div>
            </section>

            {/* Features */}
            <section className="bg-white py-16">
                <div className="max-w-6xl mx-auto px-6">

                    <h2 className="text-3xl font-bold text-center text-pink-600 mb-10">
                        Why Choose Us?
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        <div className="bg-orange-100 p-6 rounded-xl text-center">
                            <FaPaw className="text-4xl text-orange-500 mx-auto mb-4" />
                            <h3 className="font-bold">Pet Adoption</h3>
                            <p className="text-sm text-gray-600 mt-2">
                                Easy and secure adoption process.
                            </p>
                        </div>

                        <div className="bg-pink-100 p-6 rounded-xl text-center">
                            <FaHeart className="text-4xl text-pink-500 mx-auto mb-4" />
                            <h3 className="font-bold">Love & Care</h3>
                            <p className="text-sm text-gray-600 mt-2">
                                Every pet deserves love and care.
                            </p>
                        </div>

                        <div className="bg-yellow-100 p-6 rounded-xl text-center">
                            <FaHome className="text-4xl text-yellow-500 mx-auto mb-4" />
                            <h3 className="font-bold">Forever Home</h3>
                            <p className="text-sm text-gray-600 mt-2">
                                Helping pets find happy families.
                            </p>
                        </div>

                        <div className="bg-green-100 p-6 rounded-xl text-center">
                            <FaShieldAlt className="text-4xl text-green-500 mx-auto mb-4" />
                            <h3 className="font-bold">Trusted Platform</h3>
                            <p className="text-sm text-gray-600 mt-2">
                                Safe and verified adoption experience.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6">

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-3xl font-bold text-orange-500">500+</h2>
                            <p>Pets Adopted</p>
                        </div>

                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-3xl font-bold text-pink-500">300+</h2>
                            <p>Happy Families</p>
                        </div>

                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-3xl font-bold text-green-500">50+</h2>
                            <p>Volunteers</p>
                        </div>

                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-3xl font-bold text-blue-500">24/7</h2>
                            <p>Support</p>
                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
}