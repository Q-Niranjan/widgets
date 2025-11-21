import InfoCardWidget from "@/components/widgets/InfoCardWidget";
import StatCardWidget from "@/components/widgets/StatCardWidget"

export default function Home() {
  return (
    <div>
      <span className="block text-center">StatCard Widget</span>
      <StatCardWidget />
      <span className="block text-center">InfoCard</span>
      <InfoCardWidget endpoint="/api/cardData" />
    </div>
  );
}
