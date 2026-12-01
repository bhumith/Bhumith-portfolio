import React from 'react';
import MinimalNav from './components/MinimalNav';
import MaskHero from './components/MaskHero';
import EditorialChapters from './components/EditorialChapters';
import MinimalClosing from './components/MinimalClosing';

export default function App() {
  return (
    <>
      <MinimalNav />
      <main>
        <MaskHero />
        <EditorialChapters />
        <MinimalClosing />
      </main>
    </>
  );
}
