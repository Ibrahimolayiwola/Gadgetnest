import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Roboto, Syne } from "next/font/google";
import Head from "next/head";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Choose the weights you need
  variable: "--font-roboto", // Optional: to use as CSS variable
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne", // optional (for Tailwind)
  weight: ["400", "500", "600", "700", "800"], // include weights you need
});


const Layout = ({ children }) => {
  return (
    <>
      <Head>
        <title>Gadget Nest</title>
        <meta name="Description" content="An e-commerce website" />
      </Head>
     <div className={`${syne.className} ${roboto.className} `}>
        <header>
        <Navbar />
      </header>
      <main >{children}</main>
      <footer>
        <Footer />
      </footer>
     </div>
    </>
  );
};

export default Layout;
