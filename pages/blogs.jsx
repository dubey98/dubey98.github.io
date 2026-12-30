import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/Navbar";
import BlogCard from "../components/blogs/BlogCard";
import { getAllBlogs } from "../lib/api";

export default function Blogs({ blogs }) {
  return (
    <div className="site-shell">
      <Head>
        <title>Writing | Shiv Dubey</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#211E27" />
        <meta name="description" content="Programming blogs by Shiv Dubey" />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main className="journal content-width" id="main">
        <p className="eyebrow">Notes / Writing</p>
        <h1>Ideas in <em>progress.</em></h1>
        <p className="journal-intro">Thoughts on building for the web, learning new tools, and making things better.</p>
        {blogs.length > 0 ? (
          <div className="blog-grid">{blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)}</div>
        ) : (
          <div className="journal-empty">
            <span className="journal-empty-mark" aria-hidden="true">✳</span>
            <h2>Something is on the way.</h2>
            <p>I&apos;m working on articles to share here soon. In the meantime, explore my projects.</p>
            <Link className="text-link" href="/#projects">Explore my work ↗</Link>
          </div>
        )}
      </main>
      <footer className="content-width site-footer journal-footer"><span>© {new Date().getFullYear()} Shiv Dubey</span><Link href="/">Back to home ↑</Link></footer>
    </div>
  );
}

export async function getStaticProps() {
  const blogs = await getAllBlogs();
  return { props: { blogs: blogs.map((blog) => blog.data) } };
}
