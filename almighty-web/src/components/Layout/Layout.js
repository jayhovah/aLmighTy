import React, { useState, useEffect } from 'react';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import LoadingScreen from '../Common/LoadingScreen';

const Layout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="wrapper" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {isLoading && <LoadingScreen />}

      <Header />

      <main className="content" style={{ flex: 1 }}>
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;