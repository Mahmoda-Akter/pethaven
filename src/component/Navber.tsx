"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";

// type User = {
//     id: string;
//     name: string;
//     email: string;
//     image?: string;
// } | null;


const Navber = () => {
    const {
        data: session,
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession()

    const user = session?.user
    console.log(user)
    const handlelogout = async () => {
        await authClient.signOut();
    }

    const navLinks = (
        <>
            <li>
                <Link href="/">Home</Link>
            </li>

            <li>
                <Link href="/pet-listing">Pet Listing</Link>
            </li>

            <li>
                <Link href="/about">About</Link>
            </li>

            {user && (
                <>
                    <li>
                        <Link href="/add-pet">Add Pet</Link>
                    </li>

                    {/* <li>
                        <Link href="/my-pets">My Pets</Link>
                    </li> */}

                    <li>
                        <Link href="/manage-pet">Manage pets</Link>
                    </li>
                </>
            )}
        </>
    );
    return (
        <div>
            <div className="sticky top-0 z-50 w-full bg-base-100 shadow-md">
                <div className="navbar max-w-7xl mx-auto px-5">

                    {/* Navbar Start */}
                    <div className="navbar-start">

                        {/* Mobile Menu */}
                        <div className="dropdown lg:hidden">
                            <div
                                tabIndex={0}
                                role="button"
                                className="btn btn-ghost"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                </svg>
                            </div>

                            <ul
                                tabIndex={0}
                                className="menu menu-sm dropdown-content mt-3 z-[100] w-56 rounded-box bg-base-100 p-2 shadow"
                            >
                                {navLinks}

                                {!user && (
                                    <>
                                        <div className="divider my-1"></div>

                                        <li>
                                            <Link href="/login">Login</Link>
                                        </li>

                                        <li>
                                            <Link href="/signup">Sign Up</Link>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>

                        {/* Logo */}
                        <Link
                            href="/"
                            className="text-amber-500 text-2xl font-bold "
                        >
                            🐾 PatHaven
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal gap-2 font-medium">
                            {navLinks}
                        </ul>
                    </div>

                    {/* Navbar End */}
                    <div className="navbar-end gap-2">

                        {!user ? (
                            <>
                                <Link
                                    href="/login"
                                    className="btn btn-outline text-amber-500"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/signup"
                                    className="btn text-amber-500"
                                >
                                    Sign Up
                                </Link>
                            </>
                        ) : (
                            <>
                                <div className="avatar">
                                    <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                        <img
                                            src={
                                                user?.image ??
                                                "https://i.ibb.co/5x5K0Kx/avatar.png"
                                            }
                                            alt={user?.name || "User"}
                                        />
                                    </div>
                                </div>

                                <button onClick={handlelogout} className="btn btn-error">
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navber;