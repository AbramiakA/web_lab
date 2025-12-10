import React from 'react';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="content">
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}

export default App;