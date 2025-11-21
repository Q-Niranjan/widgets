"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

export type DetailItem = {
  label: string;
  value: string | number;
};

export type InfoCardProps = {
  title: string;
  badge: string;
  description: string;
  details?: DetailItem[] | null;
  onKnowMore?: () => void;
};

export default function InfoCard({
  title,
  badge,
  description,
  details,
  onKnowMore,
}: InfoCardProps) {
  return (
    <div className="border-2 border-gray-300 rounded-3xl p-8 bg-gray-100 w-full max-w-md">
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <span className="bg-black text-white font-bold text-sm rounded-full w-8 h-8 flex items-center justify-center">
          {badge}
        </span>
      </div>

      <div className="border-t-2 border-gray-400 my-4"></div>

      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {description}
      </p>

      {details && details.length > 0 && (
        <div className="space-y-2 mb-6 text-sm text-gray-700">
          {details.map((detail, idx) => (
            <div key={idx}>
              <span className="font-semibold">{detail.label}: </span>
              <span className="text-gray-600">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
      <button
        onClick={onKnowMore}
        className="flex items-center gap-2 font-bold text-black hover:opacity-70 transition-opacity"
      >
        Know More <ChevronRight size={20} />
      </button>
    </div>
  );
}
