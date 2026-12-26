type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick: () => void;
};

export default function LinkCard({
  title,
  url,
  count,
  onClick,
}: LinkCardProps) {
  return (
    <a
      href={url}
      onClick={onClick}
      // 마우스 가운데 버튼으로 새 탭을 여는 경우도 셉니다
      onAuxClick={(event) => event.button === 1 && onClick()}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block w-full rounded-2xl border border-white/60 bg-white/40 px-5 py-4 text-center font-medium shadow-[0_4px_24px_rgba(120,70,50,0.08)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <span className="block px-12">{title}</span>
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums opacity-60">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
