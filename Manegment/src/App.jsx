import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Info from './pages/Info';
import Home from './pages/Home';
import Create from './pages/Create'
import Attendance from './pages/attendance';
import History from './pages/history'

const App = () => {
  return (
    <div className="flex items-center pt-4 flex-col bg-neutral-950 min-h-screen w-full px-4">
     <Routes>
     <Route path='/' element={<Home />} />
      <Route path='/info/:id' element={<Info />} />
      <Route path='/create' element={<Create />} />
      <Route path='/attendance' element={<Attendance />} />
      <Route path='/history' element={<History />} />
      </Routes>
    </div>
  );
}

export default App;
