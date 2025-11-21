"use client";

export type StatItem = {
  label: string;
  value: number;
};

export type StatCardProps = {
  title: string;
  items: StatItem[];
  isHighlight?: boolean;
};

export default function StatCard({ title, items, isHighlight }: StatCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 ${isHighlight
          ? 'bg-black text-white'
          : 'bg-white border-2 border-gray-300'
        } min-w-[200px]`}
    >
      <h3 className="font-semibold text-lg mb-4">{title}</h3>

      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex gap-2 items-center mr-4">
            <span className="font-bold text-lg">{item.value}</span>
            <span className="text-sm">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
