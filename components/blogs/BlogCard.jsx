import Image from "next/image";
import Link from "next/link";

export default function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <Link href={`/blogs/${blog.slug}`} className="blog-card-image">
        <Image src={blog.coverImg} alt="" fill sizes="(max-width: 800px) 100vw, 45vw" className="project-image" />
      </Link>
      <div className="blog-card-content">
        <p className="eyebrow">{blog.datePublished}</p>
        <h2><Link href={`/blogs/${blog.slug}`}>{blog.title}</Link></h2>
        <p>{blog.shortDescription}</p>
        <Link className="text-link" href={`/blogs/${blog.slug}`}>Read article ↗</Link>
      </div>
    </article>
  );
}
