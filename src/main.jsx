import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Greeting from './Greeting.jsx'

createRoot(document.getElementById('root')).render(
  
  <StrictMode>
    <App  name='wasif ali' age={19}/>
    

  </StrictMode>,
)
