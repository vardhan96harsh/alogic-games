import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import Portal from './Portal.js';
import './styles.css';

createRoot(document.getElementById('root')).render(createElement(Portal));
