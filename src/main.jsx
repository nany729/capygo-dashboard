import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './assets/styles.css'

// Chart.js - register necessary controllers/elements
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale, BarElement, LineElement, PointElement)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').then(() => {
      console.log('Service Worker registrado');
    }).catch((e)=>{console.warn('SW failed', e)});
  });
}

createRoot(document.getElementById('root')).render(<App />)
