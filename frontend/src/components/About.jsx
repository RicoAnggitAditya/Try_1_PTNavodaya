import React, { useState, useEffect } from "react";
import { CheckCircle, Target, Award, Users } from "lucide-react";
import { companyInfo } from "../data/mock";
import { Card } from "./ui/card";
import AboutDetailModal from "./AboutDetailModal";
import { motion, AnimatePresence } from "framer-motion";

const About = () => {
  const [selectedValue, setSelectedValue] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  // === 🖼️ Gambar slideshow ===
  const images = [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80",
    "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1200&q=80",
  ];

  // Ganti gambar otomatis setiap 4 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  // Data About Values
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description:
        "Leveraging cutting-edge technology to deliver forward-thinking solutions.",
      image:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
      details: [
        "Adopting the latest digital technologies to enhance performance.",
        "Encouraging creative culture in engineering and planning.",
        "Partnering with emerging tech innovators and startups.",
      ],
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Committed to delivering high-quality services that exceed expectations.",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      details: [
        "Maintaining ISO-level quality standards across all projects.",
        "Encouraging continuous improvement and skill development.",
        "Strong focus on customer satisfaction and feedback.",
      ],
    },
    {
      icon: Users,
      title: "Partnership",
      description:
        "Building trusted relationships with clients through collaboration.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      details: [
        "Collaborating transparently with clients and stakeholders.",
        "Developing joint strategies for sustainable outcomes.",
        "Focusing on long-term, trust-based partnerships.",
      ],
    },
    {
      icon: CheckCircle,
      title: "Reliability",
      description:
        "Ensuring sustainable and dependable infrastructure solutions.",
      image:
        "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=1200&q=80",
      details: [
        "Delivering projects on time with consistent quality.",
        "Providing reliable post-project support and maintenance.",
        "Designing solutions for long-term sustainability.",
      ],
    },
  ];

  // Modal handlers
  const handleOpenModal = (value) => {
    setSelectedValue(value);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedValue(null);
  };

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-[#FF6F00] font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A237E] mt-4 mb-6">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-[#FF6F00] mx-auto rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Section */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-[#1A237E]">
              {companyInfo.name}
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              {companyInfo.description}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              {companyInfo.mission}
            </p>

            <div className="pt-4 space-y-3">
              {[
                "Multidisciplinary approach combining innovation and expertise.",
                "Supporting both private and public sector clients.",
                "Advancing Indonesia's digital and structural development.",
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    className="text-[#FF6F00] mt-1 flex-shrink-0"
                    size={20}
                  />
                  <p className="text-gray-700">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section with Animation */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={images[currentImage]}
                  alt="About PT Navodaya Multi Solusi"
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 1 }}
                />
              </AnimatePresence>
            </div>
            {/* Decorative shapes */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#FF6F00]/20 rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-[#1A237E]/20 rounded-2xl -z-10"></div>
          </div>
        </div>

        {/* Value Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                onClick={() => handleOpenModal(value)}
                className="cursor-pointer p-6 border-2 border-gray-100 hover:border-[#FF6F00] transition-all duration-300 hover:shadow-xl group rounded-2xl bg-white"
              >
                <div className="bg-[#FF6F00]/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FF6F00] transition-colors duration-300">
                  <Icon
                    className="text-[#FF6F00] group-hover:text-white transition-colors duration-300"
                    size={28}
                  />
                </div>
                <h4 className="text-xl font-bold text-[#1A237E] mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Modal */}
      <AboutDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        data={selectedValue}
      />
    </section>
  );
};

export default About;
