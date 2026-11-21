import './App.css';

import Calculator from './components/Calculator';
import CompareNumbers from './components/CompareNumbers';
import Discriminant from './components/Discriminant';
import RockPaperScissors from './components/RockPaperScissors';
import GuessNumber from './components/GuessNumber';

function App() {

  return (
    <div className="app">
      <h1>Mathematical Toolkit</h1>

      <div className="tools-container">
        <Calculator />
        <CompareNumbers />
        <Discriminant />
        <RockPaperScissors />
        <GuessNumber />
      </div>
    </div>
  );
}

export default App
