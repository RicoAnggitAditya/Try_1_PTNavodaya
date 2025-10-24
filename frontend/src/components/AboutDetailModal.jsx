import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const AboutDetailModal = ({ isOpen, onClose, data }) => {
  if (!data) return null;

  // Tutup modal jika klik di luar konten
  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="modal-overlay"
          onClick={handleOutsideClick}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden relative"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()} // Supaya klik di dalam card tidak menutup modal
          >
            {/* Tombol Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 bg-gray-100 hover:bg-gray-200 rounded-full p-3 shadow-sm transition"
            >
              <X size={24} className="text-gray-700" />
            </button>

            {/* Gambar Header */}
            <div className="w-full h-[320px] md:h-[380px] overflow-hidden">
              <motion.img
                src={data.image}
                alt={data.title}
                className="w-full h-full object-cover"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                onError={(e) => {
                  // fallback kalau gambar gagal dimuat
                  e.target.src = "https://via.placeholder.com/1200x600?text=Image+Not+Available";
                }}
              />
            </div>

            {/* Konten */}
            <div className="p-10 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1A237E] mb-4">
                {data.title}
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-8 border-l-4 border-[#FF6F00] pl-4">
                {data.description}
              </p>

              {/* Detail List */}
              {data.details && (
                <ul className="grid md:grid-cols-2 gap-5">
                  {data.details.map((item, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-[#FF6F00] text-xl mt-1">⚙️</span>
                      <p className="text-gray-800 leading-relaxed">{item}</p>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AboutDetailModal;
