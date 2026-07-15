"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";

const slides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    title: "Find Your Perfect Companion",
    description:
      "Give a loving pet a forever home and make a difference today.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d",
    title: "Adopt, Don't Shop",
    description:
      "Thousands of adorable pets are waiting for a caring family.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
    title: "Every Pet Deserves Love",
    description:
      "Browse available pets and start your adoption journey today.",
  },
];


const Banner = () => {
    return (
        <div>
            <section className="relative h-[70vh]">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3500 }}
                    loop
                    className="h-full"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div
                                className="relative h-[70vh] bg-cover bg-center"
                                style={{
                                    backgroundImage: `url(${slide.image})`,
                                }}
                            >
                                <div className="absolute inset-0 bg-black/50" />

                                <div className="relative z-10 flex h-full items-center">
                                    <div className="max-w-7xl mx-auto px-6 text-white">
                                        <h1 className="text-4xl md:text-6xl font-bold max-w-2xl">
                                            {slide.title}
                                        </h1>

                                        <p className="mt-5 max-w-xl text-lg text-gray-200">
                                            {slide.description}
                                        </p>

                                        <div className="mt-8 flex gap-4">
                                            <Link
                                                href="/pets"
                                                className="bg-emerald-600 hover:bg-emerald-700 transition px-6 py-3 rounded-md font-semibold"
                                            >
                                                Adopt Now
                                            </Link>

                                            <Link
                                                href="/about"
                                                className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition"
                                            >
                                                Learn More
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white text-3xl">
                    ↓
                </div>
            </section>
        </div>
    );
};

export default Banner;