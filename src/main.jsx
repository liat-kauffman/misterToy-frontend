
import { createRoot } from 'react-dom/client'

import { BrowserRouter as Router } from 'react-router-dom'
// import { RootCmp } from './cmps/RootCmp.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
 <App/>
)
