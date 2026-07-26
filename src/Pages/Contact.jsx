import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const containerRef = useRef(null);
  const formRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  // -------------------------------------------------------------
  // MASUKKAN ID EMAILJS MILIKMU DI SINI:
  // -------------------------------------------------------------
  const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useGSAP(() => {
    if (isVisible) {
      gsap.fromTo(
        ".contact-box",
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.4)"
        }
      );
    }
  }, [isVisible]);

  // Fungsi pengiriman form via EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(
        () => {
          setLoading(false);
          setStatus({ type: 'success', text: 'Message sent successfully! 🚀' });
          formRef.current.reset(); // Reset isi form
        },
        (error) => {
          setLoading(false);
          console.error('EmailJS Error:', error);
          setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
        }
      );
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center py-20 px-6 md:px-16 lg:px-24 bg-[#fffde8] overflow-hidden"
    >
      <h1 className="text-black text-4xl sm:text-5xl font-black mb-8 tracking-tight text-center">
        Contact Me<span className="text-[#FF5757]">.</span>
      </h1>

      <div className="contact-box w-full max-w-2xl text-white rounded-lg font-semibold p-6 sm:p-8 bg-slate-900 border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">

        {/* Status Notification */}
        {status.text && (
          <div className={`mb-6 p-4 rounded-sm border-2 border-black font-bold text-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${status.type === 'success' ? 'bg-[#5CE1E6] text-black' : 'bg-[#FF5757] text-white'
            }`}>
            {status.text}
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div>
            <label htmlFor="fullname" className="block text-xl font-bold text-white mb-2">
              Full Name
            </label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              placeholder="e.g. John Doe"
              className="bg-black text-white border-2 border-white w-full px-4 py-3 rounded-sm font-normal placeholder:text-gray-500 focus:outline-none focus:border-[#FFDE59] focus:ring-1 focus:ring-[#FFDE59] transition-all"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xl font-bold text-white mb-2">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g. name@example.com"
              className="bg-black text-white border-2 border-white w-full px-4 py-3 rounded-sm font-normal placeholder:text-gray-500 focus:outline-none focus:border-[#5CE1E6] focus:ring-1 focus:ring-[#5CE1E6] transition-all"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xl font-bold text-white mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              className="w-full h-40 border-2 border-white bg-black text-white px-4 py-3 rounded-sm font-normal placeholder:text-gray-500 focus:outline-none focus:border-[#FF5757] focus:ring-1 focus:ring-[#FF5757] transition-all resize-none"
              placeholder="How can I help you?"
              required
              disabled={loading}
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#FFDE59] hover:bg-[#5CE1E6] disabled:bg-gray-500 w-full px-6 py-4 text-black font-black text-lg rounded-sm border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] transition-all cursor-pointer mt-2"
          >
            {loading ? 'Sending Message...' : 'Send Message 🚀'}
          </button>

        </form>
      </div>
    </section>
  );
}