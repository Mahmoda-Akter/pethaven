"use client";

type Props = {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;

    category: string;
    setCategory: React.Dispatch<React.SetStateAction<string>>;

    gender: string;
    setGender: React.Dispatch<React.SetStateAction<string>>;

    sort: string;
    setSort: React.Dispatch<React.SetStateAction<string>>;
};

export default function Inputfild({
    search,
    setSearch,
    category,
    setCategory,
    gender,
    setGender,
    sort,
    setSort,
}: Props) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-10">
            <input
                type="text"
                placeholder="Search pets..."
                className="input input-bordered w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                className="select select-bordered"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">All Categories</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
            </select>

            <select
                className="select select-bordered"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
            >
                <option value="">All Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>

            <select
                className="select select-bordered"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
            >
                <option value="">Sort</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
            </select>
        </div>
    );
}