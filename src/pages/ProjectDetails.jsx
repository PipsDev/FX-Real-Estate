import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { projectsData } from "../assets/assets";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id.toString() === id);

  const [selectedImage, setSelectedImage] = useState(null);

  if (!project) {
    return <div className="p-8 text-center">Project not found</div>;
  }

  return (
    <div className="container mx-auto px-6 py-20">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-blue-500 hover:underline"
      >
        ← Back
      </button>

      <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
      <p className="text-gray-600 mb-1">{project.location}</p>
      <p className="text-green-600 font-semibold mb-6">{project.price}</p>

      {/* Main Image */}
      <img
        src={project.image}
        alt={project.title}
        className="max-w-full h-auto max-h-96 object-contain cursor-pointer"
        onClick={() => setSelectedImage(project.image)}
      />

      {/* Extra Images Grid */}
      {project.extraImages && project.extraImages.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4 mt-6">More Views</h2>
          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-4 gap-2 mb-2">
            {project.extraImages.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Extra view ${idx + 1}`}
                className="w-full h-auto max-h-60 object-cover rounded cursor-pointer"
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Description */}
      {project.description && (
        <p className="text-gray-800 leading-relaxed mt-4 whitespace-pre-line">
          {project.description}
        </p>
      )}

      {/* Modal for Full Image */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full view"
            className="max-w-full max-h-full rounded shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
