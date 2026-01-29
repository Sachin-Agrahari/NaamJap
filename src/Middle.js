import { useState, useEffect } from "react";
import logo from './RadhaRani.png';
import './Middle.css';

function Middle() {

  const [count, setCount] = useState(0);
  const [showFlowers, setShowFlowers] = useState(false);

  useEffect(() => {
    if (count >= 5) {
      setShowFlowers(true);
      const timer = setTimeout(() => {
        setShowFlowers(false);
        setCount(0);
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <div className="App">
      <div className="App-middle">

        <p className="radha-text">|| राधा राधा ||</p>
        <img src={logo} className="App-logo" alt="logo" />
        <p className="naam-jap">नाम जप</p>

      
        <div className="counter-box">

          <button
            className="counter-btn"
            onClick={() => count > 0 && setCount(count - 1)}
          >
            −
          </button>

          <div className="counter-value">{count}</div>

          <button
            className="counter-btn"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>
        <div className="resetdv" >
            <button
                    className="reset-btn"
                    onClick={() => count > 0 && setCount(count - 1)}
                >
                    Reset
                </button>
        </div>
        
        {showFlowers && (
          <div className="flower-container">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="flower">🌸</div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Middle;
