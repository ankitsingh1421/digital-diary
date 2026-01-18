import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

export default function Editor({
  currentDiary,
  setCurrentDiary,
  editorContent,
  setEditorContent,
  editorStyles,
  updateStyle,
  saveDiary,
  setPage,
  pageFlip
}) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-all duration-600 ${pageFlip ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
      <div className="relative max-w-5xl mx-auto p-6 flex flex-col gap-4 h-full">

        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            value={currentDiary?.title || ''}
            onChange={(e) => setCurrentDiary({ ...currentDiary, title: e.target.value })}
            className="text-3xl font-bold bg-transparent border-none text-white placeholder-slate-500 focus:outline-none w-full"
            placeholder="Untitled Diary Entry"
          />
          <div className="flex gap-2">
            <button
              onClick={() => {
                setPage('dashboard');
              }}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            >
              Back
            </button>
            <button
              onClick={saveDiary}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg font-semibold transition-all"
            >
              Save
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-lg p-4 mb-4 flex flex-wrap gap-3">
          <select
            value={editorStyles.fontFamily}
            onChange={(e) => updateStyle('fontFamily', e.target.value)}
            className="px-3 py-2 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="Georgia">Georgia</option>
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
            <option value="Verdana">Verdana</option>
          </select>

          <select
            value={editorStyles.fontSize}
            onChange={(e) => updateStyle('fontSize', e.target.value)}
            className="px-3 py-2 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="14px">14px</option>
            <option value="16px">16px</option>
            <option value="18px">18px</option>
            <option value="20px">20px</option>
            <option value="24px">24px</option>
          </select>

          <input
            type="color"
            value={editorStyles.color}
            onChange={(e) => updateStyle('color', e.target.value)}
            className="w-12 h-10 bg-slate-700 rounded-lg cursor-pointer"
            title="Text Color"
          />

          <button onClick={() => updateStyle('fontWeight', editorStyles.fontWeight === 'bold' ? 'normal' : 'bold')} className={`p-2 rounded-lg transition-colors ${editorStyles.fontWeight === 'bold' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <Bold className="w-5 h-5 text-white" />
          </button>

          <button onClick={() => updateStyle('fontStyle', editorStyles.fontStyle === 'italic' ? 'normal' : 'italic')} className={`p-2 rounded-lg transition-colors ${editorStyles.fontStyle === 'italic' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <Italic className="w-5 h-5 text-white" />
          </button>

          <button onClick={() => updateStyle('textDecoration', editorStyles.textDecoration === 'underline' ? 'none' : 'underline')} className={`p-2 rounded-lg transition-colors ${editorStyles.textDecoration === 'underline' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <Underline className="w-5 h-5 text-white" />
          </button>

          <button onClick={() => updateStyle('textAlign', 'left')} className={`p-2 rounded-lg transition-colors ${editorStyles.textAlign === 'left' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <AlignLeft className="w-5 h-5 text-white" />
          </button>

          <button onClick={() => updateStyle('textAlign', 'center')} className={`p-2 rounded-lg transition-colors ${editorStyles.textAlign === 'center' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <AlignCenter className="w-5 h-5 text-white" />
          </button>

          <button onClick={() => updateStyle('textAlign', 'right')} className={`p-2 rounded-lg transition-colors ${editorStyles.textAlign === 'right' ? 'bg-purple-600' : 'bg-slate-700 hover:bg-slate-600'}`}>
            <AlignRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Editor textarea */}
        <div className="bg-amber-50/10 backdrop-blur-sm border-2 border-amber-900/30 rounded-lg p-8 flex-1 overflow-auto">
          <textarea
            value={editorContent}
            onChange={(e) => setEditorContent(e.target.value)}
            placeholder="Start writing your thoughts..."
            className="w-full h-full bg-transparent border-none focus:outline-none resize-none"
            style={{ ...editorStyles, lineHeight: '32px' }}
          />
        </div>
      </div>
    </div>
  );
}
