export default function PromoCard({ title, subtitle, imageUrl, backgroundColor }: any) {
  return (
    <div 
      className="mx-4 my-2 p-5 rounded-2xl flex items-center justify-between"
      style={{ backgroundColor }}
    >
      <div>
        <div className="text-sm text-gray-500 font-medium mb-1">{subtitle}</div>
        <div className="text-gray-900 font-bold">{title}</div>
      </div>
      <div className="text-3xl">{imageUrl}</div>
    </div>
  );
}
