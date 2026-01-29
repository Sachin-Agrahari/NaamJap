import logo from './RadhaRani.png';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p style={{fontSize:30}} >
          || राधा  राधा ||
        </p>
        <img style={{height:100, borderRadius:100}} src={logo} className="App-logo" alt="logo" />
        <p style={{fontSize:30}} >
          नाम  जप 
        </p>
        
      </header>
      <footer className='App-footer'>
        <p>Naam</p>
      </footer>
    </div>
  );
}

export default App;
