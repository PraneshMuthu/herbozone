import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

// TODO: Replace these with your actual EmailJS credentials
// 1. Sign up at https://www.emailjs.com
// 2. Add an email service (Gmail, Outlook, etc.)
// 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Paste your IDs below
const EMAILJS_SERVICE_ID = 'service_39yp6gu';
const EMAILJS_TEMPLATE_ID = 'template_xus1nl7';
const EMAILJS_PUBLIC_KEY = '58pm-c6VuzxnhSzKh';

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState('idle'); // idle | sending | success | error

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            formRef.current,
            EMAILJS_PUBLIC_KEY
        )
        .then(() => {
            setStatus('success');
            formRef.current.reset();
            setTimeout(() => setStatus('idle'), 5000);
        })
        .catch(() => {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        });
    };

    return (
        <section className="contact section section-dark" id="contact">
            <div className="container">
                <div className="section-header">
                    <h2>Get in <span className="text-green">Touch</span></h2>
                    <p>Partner with us for a sustainable future</p>
                </div>

                <div className="contact__wrapper">
                    <form className="contact__form" ref={formRef} onSubmit={handleSubmit}>
                        <div className="contact__form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name</label>
                                <input type="text" name="from_name" placeholder="Your full name" className="form-control" required />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email Address</label>
                                <input type="email" name="from_email" placeholder="you@example.com" className="form-control" required />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Subject</label>
                            <input type="text" name="subject" placeholder="How can we help?" className="form-control" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Message</label>
                            <textarea name="message" placeholder="Tell us about your requirements..." rows="5" className="form-control" required></textarea>
                        </div>

                        {status === 'success' && (
                            <div className="contact__alert contact__alert--success">
                                Message sent successfully! We'll get back to you soon.
                            </div>
                        )}
                        {status === 'error' && (
                            <div className="contact__alert contact__alert--error">
                                Failed to send message. Please try again or email us directly.
                            </div>
                        )}

                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" width="18" height="18">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
