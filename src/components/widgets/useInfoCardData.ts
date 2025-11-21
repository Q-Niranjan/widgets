"use client";

import { useEffect, useState } from "react";
import { InfoCardProps } from "@/components/widgets/InfoCard";

export function useInfoCardData(endpoint: string) {
  const [cards, setCards] = useState<InfoCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(endpoint)
      .then((res) => res.json())
      .then((data: InfoCardProps[]) => {
        setCards(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [endpoint]);

  return { cards, loading };
}
