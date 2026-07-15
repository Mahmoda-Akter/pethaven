import Link from "next/link";
import { FaPaw, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-14">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    {/* Logo */}
                    <div>
                        <div className="flex items-center gap-2">
                            <FaPaw className="text-3xl text-amber-400" />
                            <h2 className="text-3xl font-bold text-white">
                                Pet<span className="text-amber-400">Heaven</span>
                            </h2>
                        </div>

                        <p className="mt-5 leading-7 text-gray-400">
                            PetHeaven helps rescued pets find loving families.
                            Adopt a pet today and give them a forever home filled with
                            happiness and care.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="hover:text-amber-400 transition">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/all-pets"
                                    className="hover:text-amber-400 transition"
                                >
                                    All Pets
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/add-pet"
                                    className="hover:text-amber-400 transition"
                                >
                                    Add Pet
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/login"
                                    className="hover:text-amber-400 transition"
                                >
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link
                                    href="/signup"
                                    className="hover:text-amber-400 transition"
                                >
                                    Sign Up
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Contact Us
                        </h3>

                        <div className="space-y-3">
                            <p>📍 Dhaka, Bangladesh</p>
                            <p>📧 support@petheaven.com</p>
                            <p>📞 +880 1712-345678</p>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-5">
                            Follow Us
                        </h3>

                        <p className="text-gray-400 mb-5">
                            Stay connected with us through social media.
                        </p>

                        <div className="flex gap-4">

                            <Link
                                href="https://github.com/your-github-username"
                                target="_blank"
                                className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-400 hover:text-black transition duration-300"
                            >
                                <FaGithub size={22} />
                            </Link>

                            <Link
                                href="https://linkedin.com/in/your-linkedin-username"
                                target="_blank"
                                className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-amber-400 hover:text-black transition duration-300"
                            >
                                <FaLinkedin size={22} />
                            </Link>

                        </div>
                    </div>

                </div>

                {/* Bottom */}

                <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">

                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} PetHeaven. All Rights Reserved.
                    </p>

                    <p className="text-sm text-gray-500">
                        Made with ❤️ for Pet Lovers
                    </p>

                </div>

            </div>
        </footer>
    );
};

export default Footer;