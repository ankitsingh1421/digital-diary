import { Plus, Calendar, Search, LogOut } from 'lucide-react';
import DiaryCard from './DiaryCard';

export default function Dashboard({
  user,
  filteredDiaries,
  filterDate,
  setFilterDate,
  searchTerm,
  setSearchTerm,
  createNewDiary,
  editDiary,
  deleteDiary,
  handleLogout,
  pageFlip
}) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-all duration-600 ${pageFlip ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
      <div className="relative max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Welcome, {user.username || user.email}
            </h1>
            <p className="text-slate-400 mt-2">Your personal digital sanctuary</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-700 text-white rounded-lg transition-colors">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search diaries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <button
          onClick={createNewDiary}
          className="w-full mb-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg"
        >
          <Plus className="w-5 h-5" /> Create New Diary Entry
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDiaries.map((diary) => (
            <DiaryCard
              key={diary.id}
              diary={diary}
              editDiary={editDiary}
              deleteDiary={deleteDiary}
            />
          ))}
        </div>

        {filteredDiaries.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">No diary entries found. Start writing!</p>
          </div>
        )}
      </div>
    </div>
  );
}
