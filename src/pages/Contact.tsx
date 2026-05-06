import { motion } from 'motion/react';
import { PhoneCall, MapPin, ExternalLink, Clock, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      (e.target as HTMLFormElement).reset();
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="w-full">
       <section className="bg-medical-blue text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Contact Information
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto"
          >
            We are here for you 24/7. Reach out via phone, visit our clinic, or send us a message below.
          </motion.p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Contact Details */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Get in Touch</h2>
              
              <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-3 rounded-xl shadow-sm text-medical-blue h-fit">
                  <PhoneCall size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Call Us</h3>
                  <p className="text-slate-600 mb-2">Available 24/7 for emergencies and general inquiries.</p>
                  <a href="tel:+254682231041" className="text-medical-blue font-semibold text-xl hover:text-teal-accent transition-colors">+254 68 2231041</a>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-3 rounded-xl shadow-sm text-teal-accent h-fit">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Visit Clinic</h3>
                  <p className="text-slate-600 mb-2">Ruguru-Ngandori,<br/>Off Embu–Meru Highway,<br/>Embu, Kenya</p>
                  <a href="#" className="inline-flex items-center gap-1 text-teal-accent font-medium hover:text-teal-600 transition-colors mt-2">
                    Open in Maps <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-3 rounded-xl shadow-sm text-medical-blue h-fit">
                  <Clock size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Working Hours</h3>
                  <p className="text-slate-600 font-medium">Inpatient & Maternity:</p>
                  <p className="text-slate-500 mb-2">24 Hours / 7 Days</p>
                  <p className="text-slate-600 font-medium">General Outpatient:</p>
                  <p className="text-slate-500">Mon - Sun: 24 Hours</p>
                </div>
              </div>

              {/* WhatsApp Button */}
               <a 
                href="https://wa.me/254682231041" 
                target="_blank" 
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-xl font-medium text-lg hover:bg-[#20bd5a] transition-all shadow-md hover:shadow-lg"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 lg:p-10 rounded-3xl shadow-xl border border-slate-100"
            >
              <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Send a Message</h2>
              <p className="text-slate-600 mb-8">Have a question? Fill out the form below and our reception team will get back to you shortly.</p>
              
              {isSuccess ? (
                 <div className="bg-teal-50 border border-teal-200 text-teal-800 p-6 rounded-xl text-center">
                   <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3 text-teal-600">
                     <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h3 className="font-bold text-lg mb-1">Message Sent!</h3>
                   <p className="text-sm">Thank you for contacting us. We will reply as soon as possible.</p>
                 </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors" 
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors" 
                      placeholder="e.g. 0712 345 678"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Your Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors resize-none" 
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 bg-medical-blue text-white px-6 py-4 rounded-xl font-medium hover:bg-medical-blue/90 transition-all shadow-md disabled:opacity-70"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>Send Message <Send size={18} /></>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Map embed snippet */}
      <section className="h-96 w-full bg-slate-200">
        <iframe 
          title="Liberty Maternity Clinic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15957.575510657152!2d37.445207799999995!3d-0.5342139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1826270bc3ced935%3A0xc3dd6c323f4ba40!2sEmbu%2C%20Kenya!5e0!3m2!1sen!2sus!4v1714856417772!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
