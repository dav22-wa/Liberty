import { motion } from 'motion/react';
import { CalendarCheck, ShieldCheck, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Appointment() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      <div className="bg-medical-blue py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-heading font-bold text-white mb-3"
            >
              Book an Appointment
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-200"
            >
              Schedule your visit to ensure prompt and dedicated medical care.
            </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-xl text-center border border-slate-100"
          >
            <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600">
              <CalendarCheck size={40} />
            </div>
            <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Request Received</h2>
            <p className="text-lg text-slate-600 mb-8">
              Thank you for requesting an appointment. Our team will review your details and call you shortly to confirm your booking and exact time slot.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/" 
                className="inline-flex justify-center bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                Return Home
              </Link>
              <Link 
                to="/services" 
                className="inline-flex justify-center bg-medical-blue text-white px-6 py-3 rounded-xl font-medium hover:bg-medical-blue/90 transition-colors"
               >
                 View More Services
               </Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Booking Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100"
            >
              <h2 className="text-2xl font-bold font-heading text-slate-900 mb-6 border-b border-slate-100 pb-4">Patient Information</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      id="fullName" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors" 
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors" 
                      placeholder="e.g. 0712 345 678"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Service Required *</label>
                    <select 
                      id="service" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors bg-white" 
                    >
                      <option value="" disabled selected>Select a service</option>
                      <option value="maternity">Maternity Delivery</option>
                      <option value="antenatal">Antenatal / Postnatal</option>
                      <option value="pediatric">Pediatric Care</option>
                      <option value="outpatient">General Outpatient</option>
                      <option value="planning">Family Planning</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-slate-700 mb-1">Preferred Date *</label>
                    <input 
                      type="date" 
                      id="date" 
                      required 
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors" 
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Symptoms / Reason for Visit (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-medical-blue focus:border-medical-blue outline-none transition-colors resize-none" 
                    placeholder="Provide any details that might help us prepare for your visit."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-medical-blue text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-medical-blue/90 hover:shadow-lg transition-all shadow-md mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Processing Request...' : 'Confirm Appointment Request'}
                </button>
                
                <p className="text-xs text-slate-500 text-center mt-4">
                  By booking an appointment, you agree to our confidential patient policies.
                </p>
              </form>
            </motion.div>

            {/* Sidebar info */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 pb-8">
                <h3 className="font-heading font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                  <ShieldCheck className="text-teal-accent" /> Why Book Ahead?
                </h3>
                <ul className="space-y-3 text-sm text-slate-600">
                  <li className="flex gap-2"><span className="text-teal-accent">•</span> Reduces your waiting time.</li>
                  <li className="flex gap-2"><span className="text-teal-accent">•</span> Ensures specialized doctors are available for your checkup.</li>
                  <li className="flex gap-2"><span className="text-teal-accent">•</span> Allows us to prepare your file in advance.</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center pb-8 flex flex-col items-center">
                 <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">Emergency?</h3>
                 <p className="text-slate-600 text-sm mb-4">Do not use this form for emergencies involving heavy bleeding, severe pain, or labor.</p>
                 <a href="tel:+254682231041" className="w-full bg-brand-red text-white py-3 rounded-xl font-bold hover:bg-red-700 transition-colors inline-block">
                   Call Immediately
                 </a>
              </div>

               <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200">
                 <h3 className="font-heading font-bold text-lg text-slate-900 mb-3 flex items-center gap-2">
                  <HelpCircle className="text-slate-500" /> Have questions?
                </h3>
                 <p className="text-slate-600 text-sm mb-4">You can also schedule an appointment or ask questions via WhatsApp.</p>
                 <a 
                  href="https://wa.me/254682231041" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-xl font-medium hover:bg-[#20bd5a] transition-all"
                >
                  Message us on WhatsApp
                </a>
              </div>
            </motion.div>

          </div>
        )}
      </div>
    </div>
  );
}
