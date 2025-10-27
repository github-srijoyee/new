"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle, Grid3x2 } from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const WidgetOne = () => {
  const [activeTab, setActiveTab] = useState("about me");
  const tabs = ["about me", "experiences", "recommended"];

  const renderContent = () => {
    switch (activeTab) {
      case "about me":
        return (
          <ul className="list-disc pl-5 text-gray-500">
            <ol>
              Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now
            </ol>
            <br />
            <ol>
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </ol>
          </ul>
        );
      case "experiences":
        return (
          <ul className="list-disc pl-5 text-gray-500">
            <ol>
              Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now
            </ol>
            <br />
            <ol>
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </ol>
          </ul>
        );
      case "recommended":
        return (
          <ul className="list-disc pl-5 text-gray-500">
            <ol>
              Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now
            </ol>
            <br />
            <ol>
              I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany and my 4 year old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...
            </ol>
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#363C43] rounded-2xl shadow-[6px_6px_16px_rgba(0,0,0,0.15)] p-4 md:p-6 w-full max-w-full md:max-w-2xl mx-auto">
      {/* Row with Question Mark + Tabs */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-4 mb-4 md:mb-6">
        <HelpCircle className="text-gray-300 w-5 h-5 md:w-6 md:h-6" />

        {/* Tab Bar Background */}
        <div className="relative bg-[#171717] p-2 rounded-xl flex flex-col md:flex-row gap-2 md:gap-3 flex-1 w-full">
          <motion.div
            layout
            className="absolute top-2 bottom-2 rounded-lg bg-[#28292F] shadow-[0_80px_160px_-20px_rgba(0,0,0,1)]"
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 35,
            }}
            style={{
              left: `calc(${tabs.indexOf(activeTab)} * (100% / ${tabs.length}) + 0.5rem)`,
              width: `calc((100% / ${tabs.length}) - 1rem)`,
            }}
          ></motion.div>

          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative z-10 flex-1 px-3 py-2 text-sm md:text-base rounded-lg font-medium capitalize overflow-hidden transition-all duration-300
                ${
                  activeTab === tab
                    ? "text-white shadow-[0_20px_80px_8px_rgba(0,0,0,5)]"
                    : "text-gray-400 hover:text-white"
                }`}
            >
              <span
                className={`absolute inset-0 bg-gradient-to-l from-[#171717] via-[#383941] to-[#171717]
                bg-[length:200%_100%] bg-right opacity-0 rounded-lg
                transition-all duration-[500ms] ease-linear
                hover:opacity-100 hover:bg-left`}
              ></span>
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col md:flex-row items-start gap-3 md:gap-4 mb-4 md:mb-6">
        <Grid3x2 className="text-gray-400 w-10 h-10 md:w-12 md:h-12 rotate-90 mt-2 md:mt-4" />

        {/* Scrollable Content with gradient short scrollbar */}
        <div className={`${plusJakarta.className} min-h-[120px] md:min-h-[140px] max-h-[150px] md:max-h-[160px] overflow-y-auto pr-2 md:pr-3 custom-scrollbar mt-3 md:mt-5 text-base md:text-lg`}>
          {renderContent()}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #7e7f80, #55585d);
          border-radius: 9999px;
          min-height: 25px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #7e7f80, #55585d);
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:vertical {
          height: 30px;
        }

        .custom-scrollbar {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default WidgetOne;
