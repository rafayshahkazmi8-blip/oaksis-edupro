"use client";

import React from "react";
import { Star, Users, PlayCircle, User, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface UiverseCourseCardProps {
  id: string;
  title: string;
  instructor: any;
  price: string;
  rating: number;
  students: number;
  image: string;
  level: string;
  category: string;
  demoVideo?: string;
}

const UiverseCourseCard: React.FC<UiverseCourseCardProps> = ({
  id,
  title,
  instructor,
  price,
  rating,
  students,
  image,
  level,
  category,
  demoVideo,
}) => {
  const isPopulated = typeof instructor === "object" && instructor !== null;
  const teacherName = isPopulated ? instructor.name : "Expert Instructor";
  const teacherImage = isPopulated ? instructor.profilePicture : "https://ui-avatars.com/api/?name=" + teacherName;

  const [showVideo, setShowVideo] = React.useState(false);

  return (
    <motion.div 
      className="shadow-card"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="shadow-card-inner">
        {/* Category Badge */}
        <motion.div 
          className="category-badge"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {category}
        </motion.div>

        {/* Image Section */}
        <div className="image-section">
          {showVideo && demoVideo ? (
            <video
              src={demoVideo}
              className="w-full h-full object-cover"
              controls
              autoPlay
              controlsList="nodownload"
            />
          ) : (
            <>
              <img
                src={image || "https://images.unsplash.com/photo-1516307365440-15265e8537d3?auto=format&fit=crop&q=80&w=800&h=500"}
                alt={title}
                className="card-image"
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.src = "https://images.unsplash.com/photo-1516307365440-15265e8537d3?auto=format&fit=crop&q=80&w=800&h=500";
                }}
              />
              {demoVideo && (
                <motion.button
                  onClick={() => setShowVideo(true)}
                  className="play-button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <PlayCircle className="w-12 h-12" />
                </motion.button>
              )}
            </>
          )}
          <div className="level-badge">{level}</div>
        </div>

        {/* Content Section */}
        <div className="content-section">
          <div className="rating-section">
            <div className="rating-stars">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span>{rating.toFixed(1)}</span>
            </div>
            <div className="students-count">
              <Users className="w-3.5 h-3.5" />
              <span>{(students / 1000).toFixed(1)}k</span>
            </div>
          </div>

          <h3 className="card-title">
            <Link href={`/courses/${id}`}>{title}</Link>
          </h3>

          {/* Instructor Profile */}
          <motion.div 
            className="instructor-profile"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="instructor-avatar">
              <User className="w-4 h-4" />
            </div>
            <div className="instructor-info">
              <span className="instructor-name">{teacherName}</span>
            </div>
          </motion.div>

          {/* Footer with Price and Button */}
          <div className="card-footer">
            <div className="price-tag">{price}</div>
            <motion.button
              className="action-button"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ShoppingCart className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UiverseCourseCard;
