import ContactForm from "./ContactForm";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/dubey98" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shiv-dubey/" },
  { label: "Twitter", href: "https://twitter.com/realshivdubey" },
];

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="content-width">
        <p className="eyebrow">03 / Get in touch</p>
        <div className="contact-grid">
          <div className="contact-copy">
            <h2 id="contact-title">Let&apos;s make something <em>great.</em></h2>
            <p>Have a project, an idea, or just want to say hello? Send a note and let&apos;s talk.</p>
            <a className="contact-email" href="mailto:shivdubey.dev@gmail.com">shivdubey.dev@gmail.com <span aria-hidden="true">↗</span></a>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>)}
            </div>
          </div>
          <ContactForm />
        </div>
        <footer className="site-footer"><span>© {new Date().getFullYear()} Shiv Dubey</span><a href="#intro">Back to top ↑</a></footer>
      </div>
    </section>
  );
}
