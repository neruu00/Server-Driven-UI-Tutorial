export default function ActionGrid({ actions }: any) {
  return (
    <div className="flex justify-around items-center px-4 py-6 mt-1">
      {actions.map((action: any) => (
        <button key={action.id} className="flex flex-col items-center gap-2 group flex-1">
          <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center text-2xl group-hover:bg-gray-50 transition-colors">
            {action.icon}
          </div>
          <span className="text-[13px] text-gray-600 font-medium">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
