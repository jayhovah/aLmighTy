import React from 'react';
import Header from './components/Header/Header';
import Visual from './components/Common/Visual';
import Accodian from './components/Main/Accodian';
import Contact from './components/Main/Contact';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />

      <main className="snap-container">

        <section className="snap-section">
          <Visual />
        </section>

        <section className="snap-section">
          <Accodian />
        </section>

        <section className="snap-section">
          <Contact />
        </section>
      </main>


    </div>
  );
}

export default App;