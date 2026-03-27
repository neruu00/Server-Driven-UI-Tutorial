export default function TransactionList({ transactions }: any) {
  return (
    <div className="px-2 bg-white mx-4 rounded-2xl shadow-sm mb-6 mt-2 pb-2 pt-2">
      {transactions.map((tx: any, idx: number) => (
        <div key={tx.id} className="flex justify-between items-center p-4 hover:bg-gray-50 transition-colors rounded-xl cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
              내역
            </div>
            <div>
              <div className="text-gray-900 font-medium text-sm">{tx.title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{tx.date}</div>
            </div>
          </div>
          <div className={`font-bold text-sm bg-transparent ${tx.isPositive ? 'text-blue-600' : 'text-gray-900'}`}>
            {tx.isPositive ? '+' : ''}{tx.amount.toLocaleString()}원
          </div>
        </div>
      ))}
    </div>
  );
}
