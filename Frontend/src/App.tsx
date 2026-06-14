import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.js';
import Home from './pages/Home.js';
import About from './pages/About.js';
import Meetings from './pages/Meetings.js';
import AddMeeting from './pages/AddMeeting.js';
import UpdateMeeting from './pages/UpdateMeeting.js';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="bg-orbs">
          <div className="bg-orb bg-orb-1" />
          <div className="bg-orb bg-orb-2" />
          <div className="bg-orb bg-orb-3" />
        </div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/add-meeting" element={<AddMeeting />} />
          <Route path="/update-meeting/:id" element={<UpdateMeeting />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
