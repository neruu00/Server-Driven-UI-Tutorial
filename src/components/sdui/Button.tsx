export default function Button({ label, theme, fullWidth }: any) {
  // 버튼 스타일도 통신으로 제어 가능하도록 구성
  const themeClass = theme === "light"
    ? "bg-white/20 hover:bg-white/30 text-white"
    : "bg-blue-600 hover:bg-blue-700 text-white";

  return (
    <button className={`grow py-3.5 rounded-2xl text-sm font-semibold transition-colors ${themeClass}`}>
      {label}
    </button>
  );
}
