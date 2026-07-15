"use client"
import React from 'react';
import {
    TextField,
    Label,
    Input,
    FieldError,
    Select,
    ListBox,
    Button,
    TextArea

} from "@heroui/react"
import { toast } from 'react-toastify';

const Addpetpage = () => {
    type PetInfo = {
        petName: string;
        category: string;
        breed: string;
        age: string;
        gender: string;
        size: string;
        color: string;
        vaccinated: string;
        adoptionFee: string;
        location: string;
        availableDate: string;
        imageUrl: string;
        description: string;
    };
    const Onsubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fromdata = new FormData(e.currentTarget)
        const petinfo = Object.fromEntries(fromdata.entries()) as PetInfo;
        console.log(petinfo)
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_SIDE_URL}/pets`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(petinfo),
            });

            const data = await response.json();

            console.log(data);
            if (data.insertedId) {
                toast.success("Pet added successfully! 🐾");

              
                
            } else {
                toast.error("Failed to add pet!");
            }

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div>
            <div className="min-h-screen bg-slate-100 py-12 px-4">
                <form
                    onSubmit={Onsubmit}
                    className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-8"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                        {/* Pet Name */}
                        <div className="md:col-span-2">
                            <TextField name="petName" isRequired>
                                <Label>Pet Name</Label>
                                <Input
                                    placeholder="Buddy"
                                    className="rounded-2xl"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Pet Category */}
                        <div>
                            <label className="block mb-2 font-semibold">
                                Category <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="category"
                                required
                                className="w-full h-10 rounded-2xl border border-gray-300 px-2 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Category
                                </option>
                                <option value="Dog">Dog</option>
                                <option value="Cat">Cat</option>
                                <option value="Rabbit">Rabbit</option>
                                <option value="Bird">Bird</option>
                                <option value="Fish">Fish</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {/* Breed */}
                        <TextField name="breed" isRequired>
                            <Label>Breed</Label>
                            <Input
                                placeholder="Golden Retriever"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Age */}
                        <TextField name="age" isRequired>
                            <Label>Age</Label>
                            <Input
                                placeholder="2 Years"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Gender */}
                        <div>
                            <label className="block mb-2 font-semibold">
                                Gender <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="gender"
                                required
                                className="w-full h-10 rounded-2xl border border-gray-300 px-4 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Gender
                                </option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        {/* Size */}
                        <div>
                            <label className="block mb-2 font-semibold">
                                Size <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="size"
                                required
                                className="w-full h-14 rounded-2xl border border-gray-300 px-4 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Size
                                </option>
                                <option value="Small">Small</option>
                                <option value="Medium">Medium</option>
                                <option value="Large">Large</option>
                            </select>
                        </div>

                        {/* Color */}
                        <TextField name="color" isRequired>
                            <Label>Color</Label>
                            <Input
                                placeholder="Golden"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Vaccinated */}
                        <div>
                            <label className="block mb-2 font-semibold">
                                Vaccinated <span className="text-red-500">*</span>
                            </label>

                            <select
                                name="vaccinated"
                                required
                                className="w-full h-14 rounded-2xl border border-gray-300 px-4 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select Option
                                </option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                        </div>

                        {/* Adoption Fee */}
                        <TextField name="adoptionFee" type="number" isRequired>
                            <Label>Adoption Fee</Label>
                            <Input
                                type="number"
                                placeholder="5000"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Location */}
                        <TextField name="location" isRequired>
                            <Label>Location</Label>
                            <Input
                                placeholder="Dhaka, Bangladesh"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Available From */}
                        <TextField name="availableDate" type="date" isRequired>
                            <Label>Available Date</Label>
                            <Input
                                type="date"
                                className="rounded-2xl"
                            />
                            <FieldError />
                        </TextField>

                        {/* Image */}
                        <div className="md:col-span-2">
                            <TextField name="imageUrl" isRequired>
                                <Label>Pet Image URL</Label>
                                <Input
                                    type="url"
                                    placeholder="https://example.com/pet.jpg"
                                    className="rounded-2xl"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                            <TextField name="description" isRequired>
                                <Label>Description</Label>

                                <TextArea
                                    placeholder="Write something about the pet..."
                                    className="rounded-3xl"
                                />

                                <FieldError />
                            </TextField>
                        </div>

                    </div>

                    <Button
                        type="submit"
                        variant="outline"
                        className="w-full rounded-none bg-cyan-500 text-white"
                    >
                        Add Pet
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Addpetpage;