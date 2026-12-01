
import './Contact.css';

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const data = Object.fromEntries(formData.entries());

    console.log('Contact Form Data:', data);

    alert('Your message has been submitted!');

    event.target.reset();
  }

  return (
    <div className="contact-page">

      <section className="page-banner">
        <div className="container">
          <span className="section-label">GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>We would love to hear from you. Let's start a conversation.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="section-label">CONTACT DETAILS</span>
            <h2>Let's Talk About Your Next Project</h2>

            <p>
              Have a question or need more information?
              Send us a message and we'll be happy to help.
            </p>

            <div className="contact-detail">
              <h3>Email</h3>
              <p>info@example.com</p>
            </div>

            <div className="contact-detail">
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>

            <div className="contact-detail">
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>

          <div className="contact-form-wrapper">

            <form className="contact-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Enter subject"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  required
                />
              </div>

              <button type="submit" className="primary-btn">
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;
