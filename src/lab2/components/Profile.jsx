export const Profile = ({ name, role, avatarUrl }) => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group">
      <div className="p-6 flex flex-col items-center">
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-blue-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <img
            src={avatarUrl}
            alt={name}
            className="relative w-24 h-24 object-cover rounded-full border-4 border-slate-50 dark:border-slate-700 shadow-md"
          />
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 dark:text-white text-center mb-1">
          {name}
        </h3>
        <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs font-semibold">
          {role}
        </span>
      </div>
    </div>
  )
}