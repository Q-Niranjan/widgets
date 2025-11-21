import StatCard, { StatCardProps } from "@/components/widgets/StatCard";
export default function StatCardWidget() {

  type StatCardData = StatCardProps;
  // This data will get form different registry api
  const data: StatCardData[] = [
    {
      title: "5 Registers",
      items: [
        { label: "Families", value: 3000 },
        { label: "Individuals", value: 7000 },
        { label: "Crops", value: 847 },
        { label: "Lands", value: 1950 },
      ],
      isHighlight: true,
    },
    {
      title: "1900 Change Requests",
      items: [
        { label: "Approved", value: 700 },
        { label: "Pending", value: 1900 },
      ],
      isHighlight: false,
    },
    {
      title: "7000 Incoming Message",
      items: [
        { label: "Partners", value: 5 },
        { label: "Data models", value: 3 },
      ],
      isHighlight: false,
    },
    {
      title: "1800 Outgoing Message",
      items: [
        { label: "Topics", value: 7 },
        { label: "Data models", value: 8 },
      ],
      isHighlight: false,
    },
  ];

  return (
    <div className="p-8 bg-gray-50 ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl">
        {data.map((card, idx) => (
          <StatCard
            key={idx}
            title={card.title}
            items={card.items}
            isHighlight={card.isHighlight}
          />
        ))}
      </div>
    </div>
  );
}
