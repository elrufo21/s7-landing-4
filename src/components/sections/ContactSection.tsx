import { useState, type FormEvent } from 'react';
import { contactData } from '../../data/landingData';
import { RevealOnScroll } from '../common/RevealOnScroll';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [comments, setComments] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setComments('');
  };

  return (
    <div id="contact" className="contact-style-one-area overflow-hidden half-shape-top default-padding-bottom">
      <div className="contact-shape">
        <img src={contactData.shapeBg} alt="Shape" />
      </div>

      <div className="container">
        <div className="row">
          <div className="contact-stye-one col-lg-5 pt-220 pt-md-120 pt-xs-50">
            <div className="shape-animated-arrow">
              <img src={contactData.arrowShape} alt="Arrow" />
            </div>

            <div className="contact-style-one-info">
              <h2 className="split-text">{contactData.title}</h2>
              <RevealOnScroll delay={100}>
                <p>{contactData.description}</p>
              </RevealOnScroll>
              <ul>
                <li>
                  <RevealOnScroll className="d-flex align-items-start gap-3">
                    <div className="icon">
                      <i className="fas fa-phone-alt" />
                    </div>
                    <div className="content">
                      <h5 className="title">Hotline</h5>
                      <a href={`tel:${contactData.hotline}`}>{contactData.hotline}</a>
                    </div>
                  </RevealOnScroll>
                </li>
                <li>
                  <RevealOnScroll delay={300} className="d-flex align-items-start gap-3">
                    <div className="icon">
                      <i className="fas fa-map-marker-alt" />
                    </div>
                    <div className="info">
                      <h5 className="title">Our Location</h5>
                      <p>{contactData.location}</p>
                    </div>
                  </RevealOnScroll>
                </li>
                <li>
                  <RevealOnScroll delay={500} className="d-flex align-items-start gap-3">
                    <div className="icon">
                      <i className="fas fa-envelope-open-text" />
                    </div>
                    <div className="info">
                      <h5 className="title">Official Email</h5>
                      <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
                    </div>
                  </RevealOnScroll>
                </li>
              </ul>
            </div>
          </div>

          <div className="contact-stye-one col-lg-7 pl-60 pl-md-15 pl-xs-15 mt-md-50">
            <RevealOnScroll delay={150}>
              <div className="contact-form-style-one">
                <h5 className="sub-title">{contactData.formSubTitle}</h5>
                <h2 className="title">{contactData.formTitle}</h2>
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="form-group">
                        <input
                          className="form-control"
                          id="name"
                          name="name"
                          placeholder="Name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input
                          className="form-control"
                          id="email"
                          name="email"
                          placeholder="Email*"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="form-group">
                        <input
                          className="form-control"
                          id="phone"
                          name="phone"
                          placeholder="Phone"
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="form-group comments">
                        <textarea
                          className="form-control"
                          id="comments"
                          name="comments"
                          placeholder="Tell Us About Project *"
                          value={comments}
                          onChange={(e) => setComments(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-12">
                      <button type="submit" name="submit" id="submit">
                        <i className="fa fa-paper-plane" /> Get in Touch
                      </button>
                    </div>
                  </div>
                  {sent && (
                    <div className="col-lg-12 alert-notification mt-3">
                      <div className="alert alert-success">
                        Message sent! We will get back to you shortly.
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </div>
  );
}
