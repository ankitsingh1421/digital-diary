import { Edit2, Trash2 } from 'lucide-react';

export default function DiaryCard({ diary, editDiary, deleteDiary }) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all transform hover:scale-105">
      <h3 className="text-xl font-semibold text-white mb-2">{diary.title}</h3>
      <p className="text-slate-400 text-sm mb-4">
        {new Date(diary.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      <p className="text-slate-300 mb-4 line-clamp-3">{diary.content}</p>
      <div className="flex gap-2">
        <button onClick={() => editDiary(diary)} className="flex-1 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Edit2 className="w-4 h-4" /> Edit
        </button>
        <button onClick={() => deleteDiary(diary.id)} className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Trash2 className="w-4 h-4" /> Delete
        </button>
      </div>
    </div>
  );
}
