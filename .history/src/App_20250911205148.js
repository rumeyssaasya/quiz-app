import './App.css';
import { BrowserRouter as Router , Route, Routes } from 'react-router-dom';
import Introduce from './pages/introduce/introduce';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Introduce/>}/>
          <Route path='/' element={<Introduce/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
