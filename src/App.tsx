import React from 'react';
import Header from './components/Header';
import DemoShowcase from './components/DemoShowcase';
import './styles/app.scss';
import SideNav from './components/SideNav';

const App: React.FC = () => {
  return (
    <div className="app-root">
      <Header />
      <div className="app-layout">
        <SideNav />
        <main className="app-main">
          <DemoShowcase />
        </main>
      </div>
    </div>
  );
};

export default App;