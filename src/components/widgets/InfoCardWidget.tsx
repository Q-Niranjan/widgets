"use client";

import InfoCard from "@/components/widgets/InfoCard";
import { useInfoCardData } from "@/components/widgets/useInfoCardData";

export default function InfoCardWidget({endpoint}:{endpoint:string}) {
  const { cards, loading } = useInfoCardData(endpoint);

  if (loading) return <div className="p-8">Loading cards...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {cards.map((card, idx) => (
          <InfoCard key={idx} {...card} />
        ))}
      </div>
    </div>
  );
}
