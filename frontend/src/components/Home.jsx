import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Home = () => {
  return (
    <div className="min-h-screen pb-16 flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">ホーム画面</h2>
        <p className="text-lg">ようこそ、Health Shareへ！</p>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
