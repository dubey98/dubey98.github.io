import Head from "next/head";
import Navbar from "../components/Navbar";
import Intro from "../components/Intro";
import Work from "../components/Work";
import About from "../components/About";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="site-shell">
      <Head>
        <title>Shiv Dubey</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#211E27" />
        <meta
          name="description"
          content="Portfolio of Shiv Dubey, a software engineer focused on scalable systems and product engineering"
        />
        <meta
          name="keywords"
          content="Shiv Dubey,software engineer,backend,distributed systems,portfolio"
        />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Intro />
        <Work />
        <About />
        <Contact />
      </main>
    </div>
  );
}
