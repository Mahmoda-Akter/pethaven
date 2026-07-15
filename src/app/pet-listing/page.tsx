"use client";

import { useEffect, useState } from "react";
import Inputfild from "@/component/Inputfild";
import Petcard from "@/component/Petcard";
import { Pet } from "@/component/Types";

export default function Petlistingpage() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    const fetchPets = async () => {
      const params = new URLSearchParams();

      if (search) params.append("search", search);
      if (category) params.append("category", category);
      if (gender) params.append("gender", gender);
      if (sort) params.append("sort", sort);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_SIDE_URL}/pets?${params.toString()}`
      );

      const data = await res.json();

      setPets(data);
    };

    fetchPets();
  }, [search, category, gender, sort]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Meet Our Lovely Pets 🐾</h1>

        <p className="text-gray-500 mt-3">
          Find your perfect companion and give a loving pet a forever home.
        </p>
      </div>

      <Inputfild
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        gender={gender}
        setGender={setGender}
        sort={sort}
        setSort={setSort}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {pets.map((pet) => (
          <Petcard key={pet._id} pets={pet} />
        ))}
      </div>
    </section>
  );
}