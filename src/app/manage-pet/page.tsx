import Deletepet from '@/component/Deletepet';
import { Pet } from '@/component/Types';
import Link from 'next/link';
import React from 'react';

const Managepetpage = async () => {
    const res = await fetch(`${process.env.SERVER_SIDE_URL}/pets` ,{
        cache: "no-store",
    })
    const petdata: Pet[] = await res.json()
    console.log(petdata)
    return (
        <div>
            <section className="max-w-7xl mx-auto px-4 py-10">

                {/* Heading */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold">Manage Pets</h1>
                    <p className="text-gray-500 mt-2">
                        View and manage all pets available for adoption.
                    </p>
                </div>

                {/* Table */}

                <div className="overflow-x-auto rounded-2xl shadow-lg border border-gray-200">

                    <table className="table w-full">

                        <thead className="bg-orange-500 text-white">

                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Pet Name</th>
                                <th>Category</th>
                                <th>Location</th>
                                <th>Fee</th>
                                <th>Available</th>
                                <th>Actions</th>
                            </tr>

                        </thead>

                        <tbody>

                            {petdata.map((pet, index) => (
                                <tr key={pet._id} className="hover">

                                    <td>{index + 1}</td>

                                    <td>
                                        <img
                                            src={pet.imageUrl}
                                            alt={pet.petName}
                                            className="w-16 h-16 rounded-lg object-cover"
                                        />
                                    </td>

                                    <td className="font-semibold">
                                        {pet.petName}
                                    </td>

                                    <td>{pet.category}</td>

                                    <td>{pet.location}</td>

                                    <td>৳ {pet.adoptionFee}</td>

                                    <td>{pet.availableDate}</td>

                                    <td>

                                        <div className="flex gap-2">

                                            <Link
                                                href={`/pet-listing/${pet._id}`}
                                                className="btn btn-sm btn-info text-white"
                                            >
                                                View
                                            </Link>

                                            {/* <button className="btn btn-sm btn-error text-white">
                                                Delete
                                            </button> */}
                                            <Deletepet key={pet._id} pets={pet}></Deletepet>

                                        </div>

                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>

            </section>
        </div>
    );
};

export default Managepetpage;