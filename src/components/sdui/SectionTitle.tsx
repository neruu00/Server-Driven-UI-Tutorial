export default function SectionTitle({ title, actionLabel }: any) {
  return (
    <div className="flex justify-between items-end px-6 pt-6 pb-2">
      <h2 className="text-lg font-bold text-gray-900">{title}</h2>
      {actionLabel && (
        <button className="text-[13px] font-medium text-gray-500 hover:text-gray-700">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
