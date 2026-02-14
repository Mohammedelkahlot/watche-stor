"use client";

import { useState } from "react";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  comment: string;
};

const testimonials: Testimonial[] = [
  { id: 1, name: "Ahmed Ali", role: "Business Owner", comment: "Exceptional quality and timeless design. Highly recommended." },
  { id: 2, name: "Mohammed Saleh", role: "Designer", comment: "The craftsmanship is outstanding. Truly luxury watches." },
  { id: 3, name: "Sarah Khaled", role: "Entrepreneur", comment: "Elegant, classy, and premium feel. Worth every penny." },
  { id: 4, name: "Omar Hassan", role: "Engineer", comment: "Minimal design with powerful presence. Loved it." },
  { id: 5, name: "Yousef Adel", role: "Marketer", comment: "Fast delivery and premium packaging. Excellent experience." },
  { id: 6, name: "Lina Saeed", role: "Content Creator", comment: "Luxury details and comfortable wear all day long." },
  { id: 7, name: "Khaled Naser", role: "CEO", comment: "Professional brand with high-end standards." },
  { id: 8, name: "Huda Amin", role: "Freelancer", comment: "Beautiful watch that matches any outfit." },
  { id: 9, name: "Ali Mahmoud", role: "Developer", comment: "Clean design and premium materials." },
  { id: 10, name: "Nour Fares", role: "Architect", comment: "A perfect blend of elegance and precision." },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="text-background py-20 ">
      <div className="max-w-4xl mx-auto px-6 text-center ">

        <h2 className="text-4xl font-luxury mb-10">
          What Our Clients Say
        </h2>

        {/* Slider Card */}
        <div className=" text-gray-200 rounded-2xl p-10 shadow-luxury transition-all duration-300 bg-gray-800">
          <p className="text-lg italic mb-6">
            “{testimonials[current].comment}”
          </p>

          <h4 className="text-secondary font-semibold text-xl">
            {testimonials[current].name}
          </h4>

          <span className="text-sm text-gray-500">
            {testimonials[current].role}
          </span>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            onClick={prevSlide}
            className="px-5 py-2 border border-secondary text-secondary rounded-md hover:bg-secondary hover:text-primary transition"
          >
            Prev
          </button>

          <button
            onClick={nextSlide}
            className="px-5 py-2 bg-secondary text-primary rounded-md hover:bg-goldDark transition"
          >
            Next
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6 ">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition ${
                current === index
                  ? "bg-secondary"
                  : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
