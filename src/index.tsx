import React from 'react';
import ReactDOM from 'react-dom';
import '@carbon/styles/css/styles.css';
import App from './App';
import './styles/app.scss';

const rootElement = document.getElementById('root');
if (rootElement) {
    ReactDOM.render(<App />, rootElement);
}