import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import JellyTwins from './JellyTwins.jsx';
import './game-ui.css';

createRoot(document.getElementById('root')).render(createElement(JellyTwins));
