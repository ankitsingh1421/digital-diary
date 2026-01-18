import { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import { API } from './api';

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);
  const [diaries, setDiaries] = useState([]);
  const [currentDiary, setCurrentDiary] = useState(null);

  const [filterDate, setFilterDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [pageFlip, setPageFlip] = useState(false);

  // Auth form state
  const [authForm, setAuthForm] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [authError, setAuthError] = useState('');

  // Editor state
  const [editorContent, setEditorContent] = useState('');
  const [editorStyles, setEditorStyles] = useState({
    fontSize: '16px',
    fontFamily: 'Georgia',
    color: '#1a1a1a',
    textAlign: 'left',
    fontWeight: 'normal',
    fontStyle: 'normal',
    textDecoration: 'none',
  });

  // 🔹 Load diaries
  const loadDiaries = async () => {
    const data = await API.getDiaries();
    setDiaries(data);
  };

  // 🔹 Restore login on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('authToken');

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setPage('dashboard');
    }
  }, []);

  // 🔹 Load diaries when user exists
  useEffect(() => {
    if (user) loadDiaries();
  }, [user]);

  // 🔹 Correct date + search filter
  const filteredDiaries = diaries.filter((d) => {
    const diaryDate = new Date(d.date).toISOString().split('T')[0];
    const matchesDate = filterDate ? diaryDate === filterDate : true;

    const matchesSearch = searchTerm
      ? d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.content.toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    return matchesDate && matchesSearch;
  });

  // 🔹 Login / Signup
  const handleAuth = async (isSignup) => {
    try {
      setAuthError('');

      const result = isSignup
        ? await API.signup(authForm)
        : await API.login(authForm.email, authForm.password);

      // ✅ Persist login
      localStorage.setItem('user', JSON.stringify(result.user));
      localStorage.setItem('authToken', result.token);

      setUser(result.user);
      setPage('dashboard');
      setAuthForm({ username: '', email: '', password: '' });
    } catch (err) {
      setAuthError(err.message);
    }
  };

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');

    setUser(null);
    setDiaries([]);
    setCurrentDiary(null);
    setPage('login');
  };

  // 🔹 Create new diary
  const createNewDiary = () => {
    setPageFlip(true);
    setTimeout(() => {
      setCurrentDiary({
        id: null,
        title: 'Untitled',
        content: '',
        date: new Date().toISOString(), // creation date
        styles: editorStyles,
      });
      setEditorContent('');
      setPage('editor');
      setPageFlip(false);
    }, 300);
  };

  // 🔹 Edit diary
  const editDiary = (diary) => {
    setPageFlip(true);
    setTimeout(() => {
      setCurrentDiary(diary);
      setEditorContent(diary.content);
      setEditorStyles(diary.styles || editorStyles);
      setPage('editor');
      setPageFlip(false);
    }, 300);
  };

  // 🔹 Save diary (DO NOT overwrite date)
  const saveDiary = async () => {
    const diaryData = {
      ...currentDiary,
      content: editorContent,
      styles: editorStyles,
      date: currentDiary.date || new Date().toISOString(),
    };

    await API.saveDiary(diaryData);
    await loadDiaries();
    setPage('dashboard');
  };

  // 🔹 Delete diary
  const deleteDiary = async (id) => {
    await API.deleteDiary(id);
    await loadDiaries();
  };

  const updateStyle = (key, value) =>
    setEditorStyles((prev) => ({ ...prev, [key]: value }));

  // 🔹 Routing
  if (page === 'login' || page === 'signup') {
    return (
      <AuthForm
        page={page}
        authForm={authForm}
        setAuthForm={setAuthForm}
        handleAuth={handleAuth}
        authError={authError}
        switchPage={() =>
          setPage(page === 'login' ? 'signup' : 'login')
        }
      />
    );
  }

  if (page === 'dashboard') {
    return (
      <Dashboard
        user={user}
        diaries={diaries}
        filteredDiaries={filteredDiaries}
        filterDate={filterDate}
        setFilterDate={setFilterDate}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        createNewDiary={createNewDiary}
        editDiary={editDiary}
        deleteDiary={deleteDiary}
        handleLogout={handleLogout}
        pageFlip={pageFlip}
      />
    );
  }

  if (page === 'editor') {
    return (
      <Editor
        currentDiary={currentDiary}
        setCurrentDiary={setCurrentDiary}
        editorContent={editorContent}
        setEditorContent={setEditorContent}
        editorStyles={editorStyles}
        updateStyle={updateStyle}
        saveDiary={saveDiary}
        setPage={setPage}
        pageFlip={pageFlip}
      />
    );
  }

  return null;
}

export default App;
