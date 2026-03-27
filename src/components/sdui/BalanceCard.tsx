import Button from './Button';
import SduiRenderer from './SduiRenderer';

export default function BalanceCard({ accountName, accountNumber, balance, theme, childComponents }: any) {
  // 테마를 서버 데이터에서 제어하는 예제 (SDUI의 장점: 서버에서 색상 등을 쉽게 바꿀 수 있음)
  const bgClass = theme === "blue" ? "bg-blue-600" : "bg-gray-800";

  return (
    <div className={`mx-4 p-6 rounded-[1.5rem] shadow-lg text-white mb-2 ${bgClass}`}>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-medium opacity-90">{accountName}</span>
        <button className="text-xs opacity-70 underline tracking-wider">{accountNumber}</button>
      </div>
      <div className="text-3xl font-bold mb-6 tracking-tight">
        {balance.toLocaleString()}
        <span className="text-lg font-normal ml-1 opacity-90">원</span>
      </div>

      {/* 내부 자식 요소도 SDUI 데이터를 통해 동적으로 렌더링 (재귀적 렌더러 호출) */}
      {childComponents && childComponents.length > 0 && (
        <SduiRenderer className='mt-4 flex align-center justify-between gap-4' components={childComponents} />
      )}
    </div>
  );
}
