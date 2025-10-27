"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, HelpCircle, Grid3x2 } from "lucide-react";

const WidgetTwo = () => {
  const [images, setImages] = useState<string[]>([
    "/img.jpg",
    "/img.jpg",
    "/img.jpg",
    "/img.jpg",
  ]);

  const [startIndex, setStartIndex] = useState(0);

  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setImages((prev) => [...prev, reader.result as string]);
          setStartIndex(Math.max(images.length - 2, 0)); // show last image by default
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const handleNext = () => {
    if (startIndex < images.length - 3) setStartIndex(startIndex + 1);
  };

  return (
    <div className="bg-[#363C43] rounded-2xl shadow-[6px_6px_16px_rgba(0,0,0,0.15)] p-6 w-full max-w-2xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <HelpCircle size={18} className="text-gray-400" />
          <h2 className="text-lg  text-white bg-[#171717] pl-6 pr-6 pt-3 pb-3 rounded-xl ml-3">
            Gallery
          </h2>
        </div>

        <div className="flex items-center gap-5">
          {/* Add Image button */}
          <label
            htmlFor="add-image"
            className="flex items-center gap-2 bg-[#41464D] text-white px-3 py-3 cursor-pointer 
                      rounded-full transition-all uppercase text-xs 
                      shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),0_4px_8px_rgba(0,0,0,0.7)]"
          >
            <Plus size={18} /> Add Image
            <input
              id="add-image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAddImage}
            />
          </label>

          {/* Navigation buttons */}
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className="p-2 rounded-full bg-[#2A2D31] hover:bg-[#171717] text-white transition-all disabled:opacity-40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.35),0_5px_10px_rgba(0,0,0,0.8)]"
          >
            <ArrowLeft size={18} />
          </button>

          <button
            onClick={handleNext}
            disabled={startIndex >= images.length - 3}
            className="p-2 rounded-full bg-[#2A2D31] hover:bg-[#171717] text-white transition-all disabled:opacity-40 shadow-[inset_0_2px_4px_rgba(255,255,255,0.35),0_5px_10px_rgba(0,0,0,0.8)]"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="flex items-center gap-4 my-10">
        <Grid3x2 size={20} className="text-gray-400 flex-shrink-0 rotate-90" />
        <div className="grid grid-cols-3 gap-4 flex-grow">
          {images.slice(startIndex, startIndex + 3).map((src, index) => (
            <div key={index} className="relative group">
              <div
                className="w-full aspect-square overflow-hidden rounded-lg 
                           grayscale hover:grayscale-0 
                           transition-all duration-500 ease-out
                           transform origin-bottom
                           group-hover:scale-110 group-hover:shadow-[0_12px_45px_rgba(0,0,0,0.9)]"
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WidgetTwo;

