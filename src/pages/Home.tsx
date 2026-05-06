import { motion } from 'motion/react';
import { ArrowRight, PhoneCall, HeartPulse, UserRoundCheck, ShieldCheck, Clock, Activity, Users, Baby, ActivityIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-medical-blue text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551076805-e1869043e560?auto=format&fit=crop&q=80&w=2000" 
            alt="Medical team" 
            className="w-full h-full object-cover opacity-20 Mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-medical-blue via-medical-blue/90 to-medical-blue/40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-24 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block py-1 px-3 rounded-full bg-teal-accent/20 text-teal-accent font-medium text-sm mb-6 border border-teal-accent/30"
            >
              Your Health, Our Priority
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6"
            >
              Compassionate Care for Mothers and Families in Embu
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-200 mb-10 max-w-2xl leading-relaxed"
            >
              Liberty Maternity & Nursing Home is your trusted private healthcare provider in Ruguru-Ngandori, offering specialized maternity, nursing, and outpatient services.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link 
                to="/appointment" 
                className="inline-flex items-center justify-center gap-2 bg-teal-accent text-white px-8 py-3.5 rounded-full font-medium text-lg hover:bg-teal-500 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Book Appointment
                <ArrowRight size={20} />
              </Link>
              <a 
                href="tel:+254682231041" 
                className="inline-flex items-center justify-center gap-2 bg-white text-medical-blue px-8 py-3.5 rounded-full font-medium text-lg hover:bg-slate-50 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <PhoneCall size={20} />
                Call Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1542884748-2b87b36c6b90?auto=format&fit=crop&q=80&w=1000" 
                  alt="Nursing staff caring for patient" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-teal-accent/10 rounded-full z-0 blur-2xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-medical-blue/10 rounded-full z-0 blur-2xl"></div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block border border-slate-100">
                <div className="flex items-center gap-4">
                  <div className="bg-medical-blue/10 p-3 rounded-full text-medical-blue">
                    <UserRoundCheck size={32} />
                  </div>
                  <div>
                    <p className="text-3xl font-bold font-heading text-medical-blue mt-1">1000+</p>
                    <p className="text-sm text-slate-500 font-medium">Safe Deliveries</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-6">
                Your Trusted Healthcare Partner in Embu
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At Liberty Maternity & Nursing Home, we believe every patient deserves to be treated with dignity, compassion, and professional excellence. Located ideally off the Embu-Meru Highway, we are accessible and ready to serve our community.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Our modern facility specializes in maternity care, outpatient services, and general nursing, ensuring your family's health is always in safe, capable hands.
              </p>
              <Link 
                to="/about" 
                className="inline-flex items-center gap-2 text-medical-blue font-semibold hover:text-teal-accent transition-colors pb-1 border-b-2 border-medical-blue hover:border-teal-accent"
              >
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Comprehensive Healthcare Services</h2>
            <p className="text-slate-600 text-lg">We provide specialized medical care designed to meet the unique needs of mothers, children, and families.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Baby className="w-10 h-10 text-white" />}
              title="Maternity & Delivery"
              description="Safe delivery environments with expert midwives and doctors for both standard and assisted deliveries."
            />
            <ServiceCard 
              icon={<HeartPulse className="w-10 h-10 text-white" />}
              title="Antenatal & Postnatal"
              description="Comprehensive care before and after birth to ensure the health of both mother and baby."
            />
            <ServiceCard 
              icon={<ActivityIcon className="w-10 h-10 text-white" />}
              title="General Nursing Care"
              description="Professional nursing care for recovery, chronic condition management, and post-operative care."
            />
            <ServiceCard 
              icon={<ShieldCheck className="w-10 h-10 text-white" />}
              title="Outpatient Services"
              description="Quick, reliable consultations, lab tests, and general medical care without overnight stays."
            />
            <ServiceCard 
              icon={<Activity className="w-10 h-10 text-white" />}
              title="Pediatric Care"
              description="Specialized medical attention for infants, children, and adolescents to support healthy growth."
            />
            <ServiceCard 
              icon={<Users className="w-10 h-10 text-white" />}
              title="Family Planning"
              description="Confidential counseling and a wide range of family planning methods for your family's future."
            />
          </div>

          <div className="mt-12 text-center">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center bg-white text-medical-blue border border-slate-200 px-6 py-3 rounded-full font-medium hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 mb-4">Why Choose Liberty?</h2>
            <p className="text-slate-600 text-lg">We prioritize your health, safety, and comfort at every step of your medical journey.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             <FeatureCard 
              icon={<UserRoundCheck className="w-8 h-8 text-medical-blue" />}
              title="Experienced Staff"
              description="Our team consists of highly qualified doctors, nurses, and specialists."
             />
             <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-medical-blue" />}
              title="Safe Environment"
              description="Clean, sanitized, and well-equipped facility for patient safety."
             />
             <FeatureCard 
              icon={<HeartPulse className="w-8 h-8 text-medical-blue" />}
              title="Compassionate Care"
              description="Patient-centered approach ensuring dignity and emotional support."
             />
             <FeatureCard 
              icon={<Clock className="w-8 h-8 text-medical-blue" />}
              title="24/7 Availability"
              description="Round-the-clock emergency medical attention and nursing care."
             />
          </div>
        </div>
      </section>
      
      {/* Testimonials snippet */}
      <section className="py-20 bg-medical-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-12">Trusted by Embu Families</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20">
              <div className="flex gap-1 text-teal-accent mb-4">
                {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>)}
              </div>
              <p className="text-lg text-slate-100 italic mb-6">"My delivery experience at Liberty was incredible. The nurses were attentive, the room was clean, and I felt safe throughout the entire process. Highly recommended."</p>
              <p className="font-semibold">— Sarah M., Embu</p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border border-white/20">
              <div className="flex gap-1 text-teal-accent mb-4">
                 {[...Array(5)].map((_, i) => <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>)}
              </div>
              <p className="text-lg text-slate-100 italic mb-6">"Excellent outpatient care. I brought my son in late at night with a fever, and the doctor saw us immediately. Professional and compassionate care."</p>
              <p className="font-semibold">— John K., Ruguru-Ngandori</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Bottom Block */}
      <section className="bg-slate-100 py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-6 shadow-md shadow-red-200 animate-pulse">
             <PhoneCall className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">In an Emergency? Do Not Delay.</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Our medical staff is available around the clock. If you require immediate attention, contact us right away.
          </p>
          <a 
            href="tel:+254682231041" 
            className="inline-flex items-center gap-3 bg-brand-red text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-red-700 transition-colors shadow-lg hover:-translate-y-0.5"
          >
            Call +254 68 2231041 Immediately
          </a>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="bg-medical-blue w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 mb-6">{description}</p>
      <Link to="/services" className="text-teal-accent font-medium hover:text-teal-600 inline-flex items-center gap-1 transition-colors">
        View Details <ArrowRight size={16} />
      </Link>
    </motion.div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
      <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
        {icon}
      </div>
      <h4 className="text-xl font-semibold font-heading text-slate-900 mb-2">{title}</h4>
      <p className="text-slate-600 text-sm">{description}</p>
    </div>
  );
}
