import React from 'react';
import { Pet } from './Types';
import Link from 'next/link';

type petcardProps = {
    pets: Pet;
};

const Petcard = ({ pets }: petcardProps) => {
    return (
        <div>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-2 duration-300 flex flex-col h-full">

                {/* Image */}
                <div className="h-56 overflow-hidden">
                    <img
                        src={pets.imageUrl}
                        alt={pets.petName}
                        className="w-full h-full object-cover hover:scale-110 duration-300"
                    />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">

                    {/* Badges */}
                    <div className="flex justify-between mb-3">
                        <span className="px-3 py-1 text-xs rounded-full bg-orange-100 text-orange-600 font-medium">
                            {pets.category}
                        </span>

                        <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600 font-medium">
                            {pets.gender}
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-bold text-gray-800">
                        {pets.petName}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-500 text-sm mt-2 line-clamp-3 flex-1">
                        {pets.description}
                    </p>

                    {/* Meta */}
                    <div className="space-y-2 mt-5 text-sm text-gray-600">

                        <div className="flex justify-between">
                            <span>📍 Location</span>
                            <span>{pets.location}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>💰 Adoption Fee</span>
                            <span className="font-semibold text-green-600">
                                ৳ {pets.adoptionFee}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>📅 Available</span>
                            <span>{pets.availableDate}</span>
                        </div>

                    </div>

                    {/* Button */}
                    <Link
                        href={`/pet-listing/${pets._id}`}
                        className="mt-6"
                    >
                        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl duration-300">
                            View Details
                        </button>
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default Petcard;