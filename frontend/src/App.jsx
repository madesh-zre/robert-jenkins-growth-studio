import React from "react";
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Approach from './components/Approach.jsx';
import Audience from './components/Audience.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

// Complete the layouts and interactions against the supplied desktop/mobile references.
export default function App() {
  return <>
    <Header />
    <main id="main-content"><Hero /><Approach /><Audience /><RegistrationForm /></main>
    <Footer />
  </>;
}
