/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ThemeProvider } from './components/ThemeContext';
import { Navbar } from './components/Navbar';
import { SearchHero } from './components/SearchHero';
import { DeveloperSection, Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
        <Navbar />
        <main>
          <SearchHero />
          <DeveloperSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
