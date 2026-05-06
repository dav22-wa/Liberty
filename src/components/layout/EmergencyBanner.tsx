import { PhoneCall } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <div className="bg-brand-red text-white py-2 px-4 shadow-sm z-50 relative">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center sm:justify-between text-sm sm:text-base font-medium">
        <span className="flex items-center gap-2 mb-1 sm:mb-0">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          24/7 Emergency Care Available
        </span>
        <a 
          href="tel:+254682231041" 
          className="flex items-center gap-2 hover:bg-white/10 px-3 py-1 rounded-full transition-colors"
        >
          <PhoneCall size={16} />
          Call +254 68 2231041
        </a>
      </div>
    </div>
  );
}
