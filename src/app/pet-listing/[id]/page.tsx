import { Pet } from "@/component/Types";


type PageProps = {
    params: Promise<{
        id: string;
    }>;
};

const PetDetailsPage = async ({ params }: PageProps) => {
    const { id } = await params;

    const res = await fetch(
        `${process.env.SERVER_SIDE_URL}/pets/${id}`,
        {
            cache: "no-store",
        }
    );

    const pet: Pet = await res.json();

    return (
        <section className="max-w-7xl mx-auto px-4 py-12">

            {/* Top Section */}

            <div className="grid lg:grid-cols-2 gap-12">

                {/* Image */}

                <div className="rounded-3xl overflow-hidden shadow-lg">
                    <img
                        src={pet.imageUrl}
                        alt={pet.petName}
                        width={700}
                        height={700}
                        className="w-full h-[500px] object-cover"
                    />
                </div>

                {/* Right */}

                <div>

                    <div className="flex gap-3 mb-5">

                        <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm">
                            {pet.category}
                        </span>

                        <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm">
                            {pet.gender}
                        </span>

                    </div>

                    <h1 className="text-5xl font-bold">
                        {pet.petName}
                    </h1>

                    <p className="text-gray-500 mt-5">
                        {pet.description}
                    </p>

                    <div className="mt-8 space-y-4 text-lg">

                        <p>
                            📍 <span className="font-semibold">Location:</span> {pet.location}
                        </p>

                        <p>
                            💰 <span className="font-semibold">Adoption Fee:</span> ৳ {pet.adoptionFee}
                        </p>

                        <p>
                            📅 <span className="font-semibold">Available:</span> {pet.availableDate}
                        </p>

                    </div>

                    <button className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-xl font-semibold duration-300">
                        Adopt Now
                    </button>

                </div>

            </div>

            {/* Description */}

            <div className="mt-20">

                <h2 className="text-3xl font-bold mb-6">
                    Description
                </h2>

                <div className="bg-white shadow rounded-2xl p-8">

                    <p className="text-gray-600 leading-8">
                        {pet.description}
                    </p>

                </div>

            </div>

            {/* Key Information */}

            <div className="mt-16">

                <h2 className="text-3xl font-bold mb-6">
                    Key Information
                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Breed</span>
                        <p>{pet.breed}</p>
                    </div>

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Age</span>
                        <p>{pet.age}</p>
                    </div>

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Color</span>
                        <p>{pet.color}</p>
                    </div>

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Size</span>
                        <p>{pet.size}</p>
                    </div>

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Vaccinated</span>
                        <p>{pet.vaccinated}</p>
                    </div>

                    <div className="border rounded-xl p-5">
                        <span className="font-semibold">Category</span>
                        <p>{pet.category}</p>
                    </div>

                </div>

            </div>

            {/* Reviews */}

            <div className="mt-20">

                <h2 className="text-3xl font-bold mb-6">
                    Reviews
                </h2>

                <div className="border rounded-2xl p-8">

                    <h3 className="text-xl font-semibold">
                        ⭐⭐⭐⭐⭐
                    </h3>

                    <p className="mt-4 text-gray-600">
                        No reviews yet. Be the first to review this pet after adoption.
                    </p>

                </div>

            </div>

            {/* Related */}

            <div className="mt-20">

                <h2 className="text-3xl font-bold mb-8">
                    Related Pets
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="border rounded-xl p-10 text-center">
                        Related Pet
                    </div>

                    <div className="border rounded-xl p-10 text-center">
                        Related Pet
                    </div>

                    <div className="border rounded-xl p-10 text-center">
                        Related Pet
                    </div>

                    <div className="border rounded-xl p-10 text-center">
                        Related Pet
                    </div>

                </div>

            </div>

        </section>
    );
};

export default PetDetailsPage;