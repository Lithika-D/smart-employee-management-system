import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, darkMode, onDarkModeToggle }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`app-layout ${darkMode ? 'dark-mode' : ''}`}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className={`main-content ${collapsed ? 'expanded' : ''}`}>
        <Topbar darkMode={darkMode} onDarkModeToggle={onDarkModeToggle} />
        <main className="page-content p-4">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;