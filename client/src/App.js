import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    // Uses /api which Express will route in production
    axios.get(`${process.env.REACT_APP_API_URL || '/api'}/health`)
      .then(res => setMessage(res.data.message))
      .catch(err => setMessage('API Error: ' + err.message));
  }, []);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>MERN on Azure</h1>
      <p>{message}</p>
    </div>
  );
}
export default App;