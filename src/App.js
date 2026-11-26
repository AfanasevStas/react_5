import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter.js'
import Human from './components/Human.js'
import Modal from './components/Modal.js'

function App() {
  return (
      <div className="App">
        <Counter />
        <Human />
        <Modal />
    </div>
  );
}

export default App;
