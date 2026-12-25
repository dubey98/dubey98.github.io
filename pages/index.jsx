import Head from "next/head";
import Navbar from "../components/Navbar";
import Intro from "../components/Intro";
import Projects from "../components/Projects";
import About from "../components/About";
import Contact from "../components/Contact";

export default function Home({ data }) {
  return (
    <div className="site-shell">
      <Head>
        <title>Shiv Dubey</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#211E27" />
        <meta
          name="description"
          content="Portfolio of Shiv Dubey, full stack developer"
        />
        <meta
          name="keywords"
          content="Shiv Dubey,developer,full-stack,portfolio,dubey98"
        />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Intro />
        <Projects projects={data.projects} />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export async function getStaticProps() {
  const data = {
    projects: [
      {
        images: [
          {
            src: "/vastram-1.webp",
            alt: "Vastram demo image",
          },
        ],
        projectNo: "01",
        title: "VASTRAM",
        description: [
          "An e-commerce site for small businesses, with thoughtful product categories and a clear shopping experience.",
          "Built with React, Node.js, and Bulma.",
        ],
        demoLink: "https://shiv-vastram.herokuapp.com/",
        githubLink: "https://github.com/dubey98/vastram",
        toolsArray: ["react", "nodejs", "mongodb"],
      },
      {
        images: [
          {
            src: "/karma.webp",
            alt: "Karma demo image",
          },
        ],
        projectNo: "02",
        title: "KARMA",
        description: [
          "A planner for projects, tasks, and timelines, built to make daily work easier to organize.",
          "React powers the interface, with Firebase handling authentication and data.",
        ],
        demoLink: "https://dubey98.github.io/karma/",
        githubLink: "https://github.com/dubey98/karma",
        toolsArray: ["react", "firebase"],
      },
      {
        images: [
          {
            src: "/hotel-new.webp",
            alt: "Hotel Website snapshot",
          },
        ],
        projectNo: "03",
        title: "Hotel Website",
        description: [
          "A hotel website supporting multiple locations and restaurant information.",
          "Built with React and Tailwind CSS for a fast, smooth experience.",
        ],
        demoLink: "https://hotel-next-lilac.vercel.app/",
        githubLink: "https://github.com/dubey98/fb-react-hotel",
        toolsArray: ["react", "tailwind"],
      },
    ],
  };
  // Props returned will be passed to the page component
  return { props: { data } };
}
