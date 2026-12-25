import Head from "next/head";
import Image from "next/image";
import React from "react";
import { getBlogBySlug, getBlogSlugs } from "../../lib/api";
import Link from "next/link";
import Navbar from "../../components/Navbar";

function Blog(props) {
  let blog = props && props.blog;
  if (!blog) blog = {};

  return (
    <div className="site-shell">
      <Head>
        <title>{blog.title}</title>
        <meta name="description" content={blog.shortDescription} />
        <meta
          name="keywords"
          content={blog?.tags?.map((tag) => tag.displayValue).join(" ,")}
        />
      </Head>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main className="article-page content-width" id="main">
        <Link className="text-link" href="/blogs">← All writing</Link>
        <article className="article-inner">
            <div className="article-author">
              <div className="flex items-center justify-center">
                <div className="relative h-10 w-10 overflow-hidden rounded-full outline-2 outline-custom-green outline">
                  <Image
                    src={blog.authorImageSrc}
                    alt={blog.author + " image"}
                    fill
                  />
                </div>
              </div>
              <div>
                <span>{blog.author}</span>
                <p>{blog.datePublished}</p>
              </div>
            </div>
            <h1>
              {blog.title}
            </h1>
            <div className="article-tags">
              {blog?.tags?.map((tag, index) => {
                return (
                  <span key={index}>
                    #{tag.displayValue}
                  </span>
                );
              })}
            </div>
            <div className="article-body">
              <div
                className="prose prose-invert"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              ></div>
            </div>
        </article>
      </main>
      <footer className="content-width site-footer journal-footer"><span>© {new Date().getFullYear()} Shiv Dubey</span><Link href="/blogs">More writing ↑</Link></footer>
    </div>
  );
}

export async function getStaticProps({ params }) {
  const fileContent = await getBlogBySlug(params.slug);
  return {
    props: {
      blog: {
        ...fileContent.data,
        content: fileContent.value,
      },
    },
  };
}

export async function getStaticPaths() {
  const blogSlugs = getBlogSlugs();
  return {
    paths: blogSlugs && blogSlugs.map((slug) => {
      return {
        params: {
          slug,
        },
      };
    }),
    fallback: false,
  };
}

export default Blog;
