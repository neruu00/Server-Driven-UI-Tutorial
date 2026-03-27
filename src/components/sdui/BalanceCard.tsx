import SduiRenderer from './SduiRenderer';

export default function BalanceCard({ accountName, accountNumber, balance, theme, childComponents }: any) {
  const bgClass = theme === "blue" ? "bg-blue-600" : "bg-gray-800";

  return (
    <div className={`p-6 rounded-[1.5rem] shadow-lg text-white mb-2 ${bgClass}`}>
      <div className="flex justify-between items-center mb-6">
        <span className="text-sm font-medium opacity-90">{accountName}</span>
        <button className="text-xs opacity-70 underline tracking-wider">{accountNumber}</button>
      </div>
      <div className="text-3xl font-bold mb-6 tracking-tight">
        {balance.toLocaleString()}
        <span className="text-lg font-normal ml-1 opacity-90">원</span>
      </div>

      {childComponents && childComponents.length > 0 && (
        <SduiRenderer className='mt-4 flex align-center justify-between gap-4' components={childComponents} />
      )}
    </div>
  );
}
