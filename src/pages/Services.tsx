import { motion } from 'motion/react';
import { Baby, HeartPulse, Activity, ShieldCheck, Users, Stethoscope, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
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
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-200 max-w-2xl mx-auto"
          >
            Comprehensive healthcare tailored for mothers, children, and the entire family.
          </motion.p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            
            {/* Maternity Services */}
            <ServiceDetail 
              icon={<Baby className="w-8 h-8 text-white" />}
              title="Maternity Services"
              id="maternity"
              description="Comprehensive care for mothers-to-be from conception through delivery."
              benefits={[
                "Safe, sterile delivery environment",
                "Assisted and normal delivery options",
                "Fetal heart monitoring",
                "Qualified midwives on duty 24/7"
              ]}
              when="When labor begins, or for scheduled assisted deliveries."
              image="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=1000"
              reversed={false}
            />

            {/* Antenatal Care */}
            <ServiceDetail 
              icon={<HeartPulse className="w-8 h-8 text-white" />}
              title="Antenatal & Postnatal Care"
              id="antenatal"
              description="Ensuring a healthy pregnancy journey and proper recovery after birth."
              benefits={[
                "Regular health checkups for mother and baby",
                "Nutritional counseling",
                "Ultrasound scheduling (referrals)",
                "Post-birth recovery monitoring and infant care advice"
              ]}
              when="Schedule your first visit as soon as you know you are pregnant."
              image="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=1000"
              reversed={true}
            />

            {/* Pediatric Nursing */}
            <ServiceDetail 
              icon={<Baby className="w-8 h-8 text-white" />}
              title="Pediatric Nursing"
              id="pediatric"
              description="Specialized medical attention for infants, toddlers, and adolescents."
              benefits={[
                "Immunizations and newborn assessments",
                "Treatment of childhood illnesses (fever, infections)",
                "Growth and development monitoring",
                "Dietary advice for infants"
              ]}
              when="For routine vaccines, sudden fevers, or developmental concerns."
              image="https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=1000"
              reversed={false}
            />

            {/* Outpatient Care */}
            <ServiceDetail 
              icon={<Stethoscope className="w-8 h-8 text-white" />}
              title="General Outpatient Care"
              id="outpatient"
              description="Quick, reliable medical care without the need for an overnight hospital stay."
              benefits={[
                "Consultations for fevers, pains, and general illness",
                "Laboratory testing (malaria, typhoid, blood sugar)",
                "Prescription medications via our pharmacy",
                "Wound dressing and minor procedures"
              ]}
              when="When you feel unwell but do not require emergency hospitalization."
              image="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
              reversed={true}
            />

             {/* Family Planning */}
             <ServiceDetail 
              icon={<Users className="w-8 h-8 text-white" />}
              title="Family Planning Services"
              id="family-planning"
              description="Confidential counseling to help you plan your family's future safely."
              benefits={[
                "Private consultations",
                "Short-term methods (pills, injections)",
                "Long-term methods (implants, IUDs)",
                "Reproductive health education"
              ]}
              when="When you wish to space out pregnancies or prevent unwanted pregnancy."
              image="https://images.unsplash.com/photo-1574482620826-40685ca5ebe2?auto=format&fit=crop&q=80&w=1000"
              reversed={false}
            />

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-6">Need a consultation?</h2>
          <p className="text-lg text-slate-600 mb-8">Schedule an appointment today to discuss your healthcare needs with our professional staff.</p>
          <Link 
            to="/appointment" 
            className="inline-flex items-center gap-2 bg-medical-blue text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-medical-blue/90 shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </div>
  );
}

interface ServiceDetailProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  id: string;
  benefits: string[];
  when: string;
  image: string;
  reversed: boolean;
}

function ServiceDetail({ icon, title, description, id, benefits, when, image, reversed }: ServiceDetailProps) {
  return (
    <div id={id} className={`flex flex-col lg:flex-row gap-10 lg:gap-16 items-center ${reversed ? 'lg:flex-row-reverse' : ''}`}>
      <motion.div 
        initial={{ opacity: 0, x: reversed ? 20 : -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2"
      >
        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: reversed ? -20 : 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="w-full lg:w-1/2"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-medical-blue p-3 rounded-xl shadow-sm">
            {icon}
          </div>
          <h2 className="text-3xl font-bold font-heading text-slate-900">{title}</h2>
        </div>
        <p className="text-lg text-slate-600 mb-6">{description}</p>
        
        <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <ChevronRight className="text-teal-accent h-5 w-5" /> 
          Key Benefits
        </h4>
        <ul className="space-y-2 mb-8 ml-7">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="text-slate-600 list-disc">{benefit}</li>
          ))}
        </ul>

        <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 border-l-4 border-l-teal-accent">
          <h4 className="font-semibold text-slate-900 mb-1">When to visit:</h4>
          <p className="text-slate-600">{when}</p>
        </div>
      </motion.div>
    </div>
  );
}
