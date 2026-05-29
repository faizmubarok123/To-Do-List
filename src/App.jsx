import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

// =========================================================
// 1. KOMPONEN: Header (Navigasi Atas Bergaya Apple)
// =========================================================
function Header() {
  return (
    <header className="apple-header">
      <div className="apple-logo">Task.</div>
      <nav className="apple-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? "apple-nav-link active" : "apple-nav-link"}
        >
          Tugas
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? "apple-nav-link active" : "apple-nav-link"}
        >
          Tentang
        </NavLink>
      </nav>
    </header>
  );
}

// =========================================================
// 2. KOMPONEN: TodoInput (Formulir Tambah Tugas)
// =========================================================
function TodoInput({ onAddTodo }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTodo(text);
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Tambahkan tugas baru..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="todo-button">
        Tambah
      </button>
    </form>
  );
}

// =========================================================
// 3. KOMPONEN: TodoItem (Baris Tugas Individual)
// =========================================================
function TodoItem({ todo, onDelete, onToggle }) {
  const { id, text, completed } = todo;

  return (
    <div className={`todo-item ${completed ? 'completed' : ''}`}>
      <div className="todo-item-left" onClick={() => onToggle(id)}>
        <span className="todo-checkbox">
          {completed && (
            <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="3" fill="none">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </span>
        <span className="todo-text">{text}</span>
      </div>
      <button className="todo-delete" onClick={() => onDelete(id)} aria-label="Hapus tugas">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
}

// =========================================================
// 4. KOMPONEN: TodoList (Kontainer List Tugas)
// =========================================================
function TodoList({ todos, onDeleteTodo, onToggleTodo }) {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        <p>Belum ada tugas hari ini.</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDeleteTodo}
          onToggle={onToggleTodo}
        />
      ))}
    </div>
  );
}

// =========================================================
// 5. HALAMAN: Home (Manajemen State & Aliran Data)
// =========================================================
function Home() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('apple_todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('apple_todos', JSON.stringify(todos));
  }, [todos]);

  // Tambah Tugas — Menggunakan SPREAD OPERATOR (...) menghindari mutasi langsung
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Hapus Tugas — Menggunakan .FILTER() untuk menghasilkan array baru tanpa ID terpilih
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Toggle Status Tugas — Menggunakan .MAP() untuk modifikasi data secara aman
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const activeCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="home-container">
      <div className="title-section">
        <h1>Daftar Tugas</h1>
        <p>{activeCount} tugas aktif belum selesai</p>
      </div>

      <TodoInput onAddTodo={handleAddTodo} />
      
      <TodoList 
        todos={todos} 
        onDeleteTodo={handleDeleteTodo} 
        onToggleTodo={handleToggleTodo} 
      />
    </div>
  );
}

// =========================================================
// 6. HALAMAN: About (Informasi Arsitektur Proyek)
// =========================================================
function About() {
  return (
    <div className="about-container">
      <h1>Tentang Proyek</h1>
      <p className="about-intro">
        Aplikasi ini merupakan bentuk implementasi praktis konsep pengembangan frontend modern menggunakan framework ReactJS.
      </p>

      <div className="about-card">
        <h3>Prinsip & Konsep Terapan</h3>
        <ul className="about-list">
          <li><strong>Immutability:</strong> Pembaruan state dikelola secara aman menggunakan salinan array via <code>spread operator (...)</code> dan metode penyaringan <code>.filter()</code>.</li>
          <li><strong>Local Storage:</strong> Penyimpanan data secara persisten langsung pada memori lokal penjelajah web Anda.</li>
          <li><strong>Komponen Modular:</strong> Pembagian logika antarmuka yang tersusun rapi antara masukan, kontainer daftar, dan item tugas.</li>
          <li><strong>Single Page Application (SPA):</strong> Transisi rute halaman yang lancar tanpa memicu pemuatan ulang dokumen HTML secara keseluruhan.</li>
        </ul>
      </div>
    </div>
  );
}

// =========================================================
// 7. KOMPONEN: Footer (Bagian Bawah Halaman)
// =========================================================
function Footer() {
  return (
    <footer className="apple-footer">
      <p>© {new Date().getFullYear()} Task. Dirancang dengan minimalisme modern.</p>
    </footer>
  );
}

// =========================================================
// 8. KOMPONEN UTAMA: App (Inisialisasi Rute Aplikasi)
// =========================================================
export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="apple-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}