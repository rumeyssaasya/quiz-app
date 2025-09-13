import './App.css';
import { BrowserRouter as Router , Route, Routes } from 'react-router-dom';
import Introduce from './pages/introduce/introduce';
import Quiz from './pages/quiz/quiz';

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Introduce/>}/>
          <Route path='/quiz/:difficulty/:amount' element={<Quiz/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
