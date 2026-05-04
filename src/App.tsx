/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Trust from './components/Trust';
import Catering from './components/Catering';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-cfa-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Trust />
        <Catering />
      </main>
      <Footer />
    </div>
  );
}

