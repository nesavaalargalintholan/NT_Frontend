import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Blogs } from "./pages/Blogs";
import { Contact } from "./pages/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <div>
        <Home />
        <About />
        <Services />
        <Blogs />
        <Contact />
      </div>
    </>
  );
}