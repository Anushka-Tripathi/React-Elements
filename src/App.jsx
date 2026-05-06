import { Routes, Route, Link } from 'react-router-dom';
import LiveInput from './components/LiveInput';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

const App = () => {
  return (
    <div className="container">
      <h1>Set 3</h1>

      <section>
        <h2>Q1 - Live Input Update</h2>
        <LiveInput />
      </section>

      <hr />

      <section>
        <h2>Q2 - React Router</h2>
        <nav>
          <Link to="/">Home</Link> | {' '}
          <Link to="/about">About</Link> | {' '}
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="page-area">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </section>
    </div>
  );
};

export default App;