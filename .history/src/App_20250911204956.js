import './App.css';
import { BrowserRouter as Router , Route, Routes } from 'react-router-dom';
import introduce from './pages/introduce/introduce';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<introduce/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
