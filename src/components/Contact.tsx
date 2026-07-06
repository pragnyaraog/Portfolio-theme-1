import type { FC } from 'react';

const Contact: FC = () => {
  return (
    <section id="contact" className="section-contact">
      <div className="section-heading-wrap">
        <h2 className="section-heading">Let's Build the Future Together</h2>
      </div>

      <p className="section-copy">
        I'm actively looking for Software Engineering opportunities where I can contribute, learn, and create impactful solutions.
        Whether you're hiring, collaborating, or simply want to say hello, my inbox is always open.
      </p>

      <div className="contact-grid">
        <div className="contact-card contact-card-primary">
          <p className="contact-card-text">
            Ready to build something meaningful? Drop a message and let's connect.
          </p>

          <a className="btn-primary" href="mailto:pragnyarao8@gmail.com">
            Get In Touch
          </a>
        </div>

        <div className="contact-info-stack">
          <div className="contact-info-card">
            <span className="contact-info-title">📧 Email</span>
            <a className="contact-info-link" href="mailto:pragnyarao8@gmail.com">
              pragnyarao8@gmail.com
            </a>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-title">💼 LinkedIn</span>
            <a className="contact-info-link" href="#">
              Connect with me professionally
            </a>
          </div>
        </div>
      </div>

      <div className="contact-footer">
        <span>🚀 Open to Software Engineer Opportunities</span>
      </div>

      <p className="contact-quote">"Code with purpose. Build with passion."</p>
    </section>
  );
};

export default Contact;
