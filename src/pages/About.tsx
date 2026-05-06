import { motion } from 'motion/react';
import { Target, Heart, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-medical-blue text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto"
          >
            Dedicated to improving maternal and family health in Embu Region with compassionate, professional care.
          </motion.p>
        </div>
      </section>

      {/* History & Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
             <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Our Clinic History</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Liberty Maternity & Nursing Home was established with a clear mission: to provide safe, accessible, and high-quality healthcare to the residents of fully Ruguru-Ngandori, Embu, and its surrounding areas.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Recognizing the critical need for specialized maternal care and reliable outpatient services, we built a modern facility equipped to handle standard and emergency medical situations. Over the years, we have grown into a trusted community partner, celebrating thousands of safe deliveries and successful treatments.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our commitment remains unwavering: every patient who walks through our doors is treated with dignity, respect, and the highest standard of medical professionalism.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 gap-6"
            >
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex gap-6">
                <div className="bg-medical-blue/10 p-4 rounded-xl h-fit text-medical-blue">
                  <Target size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Our Mission</h3>
                  <p className="text-slate-600">To deliver compassionate, comprehensive, and affordable healthcare services, prioritizing maternal, child, and family wellness in a safe environment.</p>
                </div>
              </div>
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 flex gap-6">
                <div className="bg-teal-accent/10 p-4 rounded-xl h-fit text-teal-accent">
                  <Heart size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-2">Our Vision</h3>
                  <p className="text-slate-600">To be the leading private healthcare provider in Embu County, recognized for clinical excellence, patient safety, and community trust.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600 text-lg">The principles that guide our daily practice and patient interactions.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-slate-100">
              <div className="bg-medical-blue text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={24} />
              </div>
              <h3 className="text-xl font-semibold font-heading text-slate-900 mb-3">Care & Compassion</h3>
              <p className="text-slate-600 text-sm">We treat every patient like family, offering empathy and emotional support alongside medical treatment.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-slate-100">
              <div className="bg-teal-accent text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-semibold font-heading text-slate-900 mb-3">Safety First</h3>
              <p className="text-slate-600 text-sm">Maintaining the highest standards of hygiene, infection control, and clinical safety protocols.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-slate-100">
              <div className="bg-medical-blue text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-semibold font-heading text-slate-900 mb-3">Dignity</h3>
              <p className="text-slate-600 text-sm">Respecting patient privacy, offering confidential care, and honoring personal choices.</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-slate-100">
              <div className="bg-teal-accent text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-semibold font-heading text-slate-900 mb-3">Professionalism</h3>
              <p className="text-slate-600 text-sm">Committed to ethical medical practices, continuous learning, and clinical excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Overview Banner */}
      <section className="py-20 lg:py-28 relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
            alt="Hospital facility" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">A Modern Setting for Healing</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            Our clinic features clean, comfortable wards, a fully-equipped delivery room, an updated pharmacy, and comfortable waiting areas to ensure your visit is as pleasant as possible.
          </p>
        </div>
      </section>
    </div>
  );
}
