import React, { useEffect, useState, useRef } from "react";
import { assets, projectsData } from "../assets/assets";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);
  const sliderRef = useRef(null);
  const [gapPercent, setGapPercent] = useState(0);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(3);
      } else if (window.innerWidth >= 640) {
        setCardsToShow(2);
      } else {
        setCardsToShow(1);
      }
    };

    const updateGapPercent = () => {
      if (sliderRef.current) {
        const computedStyle = window.getComputedStyle(sliderRef.current);
        const gapPx = parseFloat(computedStyle.gap || "0");
        const sliderWidth = sliderRef.current.offsetWidth;
        setGapPercent((gapPx / sliderWidth) * 100);
      }
    };

    updateCardsToShow();
    updateGapPercent();

    window.addEventListener("resize", () => {
      updateCardsToShow();
      updateGapPercent();
    });

    return () => {
      window.removeEventListener("resize", updateCardsToShow);
      window.removeEventListener("resize", updateGapPercent);
    };
  }, []);

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Projects"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center text-slate-800 ">
        Projects{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Completed
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-8 max-w-80 mx-auto">
        Crafting Spaces, Building Legacies - Explore Our Portfolio
      </p>

      {/* Slider buttons */}
      <div className="flex justify-end items-center mb-8">
        <button
          onClick={prevProject}
          className="p-3 bg-gray-200 rounded mr-2"
          aria-label="Previous Projects"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={nextProject}
          className="p-3 bg-gray-200 rounded"
          aria-label="Next Projects"
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* Project slider */}
      <div className="overflow-hidden">
        <div
          ref={sliderRef}
          className="flex gap-8 transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${
              currentIndex * (100 / cardsToShow + gapPercent)
            }%)`,
          }}
        >
          {projectsData.map((project, index) => (
            <Link
              to={`/project/${project.id}`}
              key={index}
              className="relative flex-shrink-0 p-4"
              style={{ flex: `0 0 ${100 / cardsToShow}%` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 sm:h-64 mb-6 object-cover rounded-lg"
              />
              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md rounded-md">
                  <h2 className="text-xl font-semibold text-gray-800">
                    {project.title}
                  </h2>
                  <p className="text-green-500 text-sm">
                    {project.price} <span className="px-1">|</span>{" "}
                    {project.location}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;
