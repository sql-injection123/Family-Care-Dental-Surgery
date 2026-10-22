// src/components/TestimonialSlider.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const INITIAL_REVIEWS = [
  {
    _id: "default-1",
    name: "Mutale K.",
    rating: 5,
    message: "I used to be terrified of dental visits, but Dr. and the team at Family Care made me feel completely relaxed. Root canal was painless and fast!",
    createdAt: "2026-03-15T10:30:00Z",
    location: "Chelston, Lusaka"
  },
  {
    _id: "default-2",
    name: "Chileshe M.",
    rating: 5,
    message: "Direct billing with my insurance (SES) was so seamless. My daughter had braces fitted here and the staff are always patient and cheerful.",
    createdAt: "2026-04-02T14:15:00Z",
    location: "Avondale, Lusaka"
  },
  {
    _id: "default-3",
    name: "Brenda S.",
    rating: 5,
    message: "Best teeth cleaning and whitening service in town! Super modern clinic, very clean, and top-tier professionalism. Highly recommend to everyone.",
    createdAt: "2026-05-18T09:00:00Z",
    location: "Rhodes Park, Lusaka"
  },
  {
    _id: "default-4",
    name: "James T.",
    rating: 5,
    message: "Had a severe toothache on Sunday morning and their emergency response was fantastic. Walking in felt like a breeze. Excellent care!",
    createdAt: "2026-06-01T11:45:00Z",
    location: "Kabulonga, Lusaka"
  }
];

const TestimonialSlider = () => {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => {
        if (!res.ok) throw new Error("Could not fetch dynamic reviews");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          // Merge dynamic database reviews with initial baseline testimonials
          const combined = [...data, ...INITIAL_REVIEWS];
          // Deduplicate by name/id
          const unique = combined.filter((v, i, a) => a.findIndex(t => t.name === v.name) === i);
          setReviews(unique);
        }
      })
      .catch((err) => {
        console.warn("Using baseline patient reviews:", err.message);
      });
  }, []);

  const formatDate = (date) => {
    if (!date) return "";
    try {
      return new Date(date).toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "";
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {reviews.slice(0, 6).map((review, index) => (
        <motion.div
          key={review._id || index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex flex-col justify-between"
        >
          {/* Review Message */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-yellow-400 text-lg">
                {"★".repeat(review.rating || 5)}
              </span>
              {review.createdAt && (
                <span className="text-xs text-slate-400">
                  {formatDate(review.createdAt)}
                </span>
              )}
            </div>

            <p className="text-slate-700 mb-6 italic leading-relaxed text-sm md:text-base">
              "{review.message}"
            </p>
          </div>

          {/* Author */}
          <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
            <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center text-sm">
              {review.name ? review.name.charAt(0).toUpperCase() : "P"}
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                {review.name}
              </h4>
              <p className="text-xs text-slate-400">
                {review.location || "Verified Patient"}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TestimonialSlider;
