import  { React} from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Home} from './pages/home';
import { Dashboard } from './pages/dashboard';
import { Stopwatch } from './pages/Stopwatch';
import { ColorBox } from './pages/ColorBox';
import { ColourBox } from './pages/ColourBox';

function App() {


  return (

    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/stopwatch' element={<Stopwatch />} />
        <Route path='/colorbox' element={<ColorBox />} />
        <Route path='/colourbox' element={<ColourBox />} />
        {/* Default path */}
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </BrowserRouter>

  )
}

export default App
