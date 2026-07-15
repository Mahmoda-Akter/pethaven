import React from "react";
import Petcard from "@/component/Petcard";
import { Pet } from "@/component/Types";

const Feautresection = async () => {
    const res = await fetch(`${process.env.SERVER_SIDE_URL}/pets`);

    const data: Pet[] = await res.json();

    return (
        <section className="max-w-7xl mx-auto py-16 px-6">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-bold">Featured Pets 🐾</h2>
                <p className="text-gray-500 mt-2">
                    Meet our adorable pets looking for a loving home.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {data.slice(0, 4).map((pet) => (
                    <Petcard key={pet._id} pets={pet} />
                ))}
            </div>
        </section>
    );
};

export default Feautresection;