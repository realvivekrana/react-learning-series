import './App.css';
import Header from './components/header';
import Slider from './components/slider';
import Main from './components/main';

function App() {
  return (
    <div className="container-fluid">
        <h1 className="text-light bg-dark p-2 mt-2">SKILL ACADEMY</h1>
        <Header />
        <Slider />
        <Main />
    </div>
  );
}

export default App;