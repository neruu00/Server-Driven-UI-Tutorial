export default function Header({ userName, profileImageUrl, greeting }: any) {
  return (
    <div className="flex justify-between items-center py-5 px-6 shrink-0">
      <div>
        <div className="text-gray-500 text-sm font-medium">{greeting}</div>
        <div className="text-2xl font-bold text-gray-900 mt-1">{userName}님</div>
      </div>
      <img src={profileImageUrl} alt="profile" className="w-12 h-12 rounded-full bg-gray-200 shadow-sm" />
    </div>
  );
}
