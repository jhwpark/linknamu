"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links, type ClickCounts } from "@/lib/links";

export default function LinkList() {
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<ClickCounts>) : null))
      .then((data) => {
        if (!data) return;
        // 응답이 오기 전에 누른 클릭이 화면에서 되돌아가지 않도록 큰 값을 씁니다
        setCounts((prev) => {
          const next = { ...prev };
          for (const [id, count] of Object.entries(data)) {
            next[id] = Math.max(count, prev[id] ?? 0);
          }
          return next;
        });
      })
      .catch(() => {});
  }, []);

  function handleClick(id: string) {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <ul className="mt-8 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
