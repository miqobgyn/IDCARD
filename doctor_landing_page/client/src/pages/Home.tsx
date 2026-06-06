import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CalendarCheck, 
  UserPlus, 
  MessageCircle, 
  Phone, 
  MapPin, 
  ChevronDown, 
  Hospital, 
  Stethoscope,
  Award,
  Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 15,
      mass: 1
    }
  }
};

const clinicList = [
  {
    name: "Halobumil Palembang",
    instagram: "@halobumil.ilir.barat.plm",
    instagramUrl: "https://instagram.com/halobumil.ilir.barat.plm",
    contact: "WA",
    contactUrl: "https://wa.me/628111796690",
    color: "bg-pink-50 text-pink-600 border-pink-100"
  },
  {
    name: "Klinik Al-Syifa 1 & 2",
    instagram: "@alsyifa_klinik",
    instagramUrl: "https://instagram.com/alsyifa_klinik",
    contact: "WA 1",
    contactUrl: "https://wa.me/628127110717",
    contact2: "WA 2",
    contactUrl2: "https://wa.me/628117873717",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100"
  },
  {
    name: "Klinik May Medika",
    instagram: "@may_medika",
    instagramUrl: "https://instagram.com/may_medika",
    contact: "WA",
    contactUrl: "https://wa.me/628117191908",
    color: "bg-purple-50 text-purple-600 border-purple-100"
  },
  {
    name: "Klinik Varia Medika",
    instagram: "@klinik_variamedika",
    instagramUrl: "https://instagram.com/klinik_variamedika",
    contact: "Call",
    contactUrl: "tel:0711443812",
    color: "bg-blue-50 text-blue-600 border-blue-100"
  }
];

export default function Home() {
  const [isClinicsOpen, setIsClinicsOpen] = useState(false);

  const saveContact = () => {
    const vCardData = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:dr. M. Izwan Iqbal Tyasta, Sp.OG, FICS",
      "N:Tyasta;M. Izwan Iqbal;;dr.;Sp.OG, FICS",
      "ORG:Dokter Spesialis Obstetri & Ginekologi",
      "TEL;TYPE=CELL:085710280492",
      "END:VCARD"
    ].join("\n");
    const blob = new Blob([vCardData], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "dr_Izwan_Iqbal_Tyasta.vcf";
    link.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Ambient Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ 
            x: [0, 50, 0], 
            y: [0, 30, 0],
            scale: [1, 1.1, 1] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[500px] h-[500px] bg-pink-200/30 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, -30, 0], 
            y: [0, 50, 0],
            scale: [1, 1.2, 1] 
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] -right-[10%] w-[400px] h-[400px] bg-cyan-200/30 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            x: [0, 40, 0], 
            y: [0, -40, 0] 
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute -bottom-[10%] left-[20%] w-[600px] h-[600px] bg-blue-100/30 rounded-full blur-[100px]" 
        />
      </div>

      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md md:max-w-2xl glass-panel rounded-[2.5rem] overflow-hidden relative z-10 p-1"
      >
        <div className="p-6 md:p-10">
          
          {/* Header Section */}
          <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-6 mb-10 text-center md:text-left">
            
            {/* Profile Image */}
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring" as const, stiffness: 300 }}
              className="flex-shrink-0 mx-auto md:mx-0 relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-pink-400 rounded-full blur-md opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
              <div className="w-36 h-36 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white relative z-10">
                <img 
                  src="/images/doctor-profile.png" 
                  alt="dr. Izwan" 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://api.dicebear.com/9.x/avataaars/svg?seed=DrIzwan';
                  }}
                />
              </div>
            </motion.div>

            {/* Identity */}
            <div className="flex-1">
              <motion.div variants={itemVariants}>
                <Badge variant="secondary" className="mb-3 px-3 py-1 text-[10px] font-bold tracking-widest text-cyan-700 bg-cyan-100/60 hover:bg-cyan-200/60 uppercase border-none">
                  Dokter SpOG Palembang
                </Badge>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight mb-2">
                dr. M. Izwan Iqbal T., <span className="text-cyan-600">Sp.OG, FICS</span>
              </motion.h1>
              
              <motion.h2 variants={itemVariants} className="text-sm md:text-base font-medium text-slate-500 mb-4 flex items-center justify-center md:justify-start gap-2">
                <Stethoscope className="w-4 h-4 text-pink-400" />
                Dokter Spesialis Obstetri & Ginekologi
              </motion.h2>
              
              <motion.div variants={itemVariants} className="flex flex-wrap justify-center md:justify-start gap-2 mb-5">
                {["POGI", "IDI", "ISUOG", "ICS", "IGES"].map((org, i) => (
                  <span key={i} className="px-2.5 py-1 bg-white/60 text-slate-500 text-[10px] rounded-lg font-bold border border-white/50 shadow-sm hover:bg-white hover:text-cyan-600 transition-colors cursor-default">
                    {org}
                  </span>
                ))}
              </motion.div>

              <motion.p variants={itemVariants} className="text-xs md:text-sm text-slate-500 leading-relaxed bg-white/30 p-3 rounded-xl border border-white/40">
                Melayani Konsultasi Masalah Kandungan dan Kebidanan, USG Kehamilan 2D/3D/4D, USG Ginekologi, Pelayanan KB, dan Promil.
              </motion.p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="space-y-3 mb-10">
            <a href="#booking-list" className="block group">
              <div className="glass-btn-primary w-full py-4 rounded-2xl flex items-center justify-center gap-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <CalendarCheck className="w-5 h-5" />
                <span className="font-bold text-base relative z-10">Buat Janji Dokter Kandungan</span>
              </div>
            </a>

            <button onClick={saveContact} className="block w-full group">
              <div className="glass-btn-secondary w-full py-3.5 rounded-2xl flex items-center justify-center gap-2.5">
                <UserPlus className="w-4 h-4" />
                <span className="font-bold text-sm">Simpan Kontak ke HP</span>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-3">
              <a 
                href="https://wa.me/6285710280492?text=Halo%20Dok%2C%20saya%20ingin%20konsultasi%20gratis" 
                target="_blank"
                rel="noreferrer"
                className="py-3.5 bg-emerald-50/80 border border-emerald-200 text-emerald-700 font-bold text-center rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100 hover:bg-emerald-100 flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konsultasi WA Gratis</span>
              </a>

              <a 
                href="https://www.threads.net/@izwan_iqbal" 
                target="_blank"
                rel="noreferrer"
                className="py-3.5 bg-slate-50/80 border border-slate-200 text-slate-700 font-bold text-center rounded-2xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100 hover:bg-slate-100 flex items-center justify-center gap-2 text-sm"
              >
                <span className="font-serif italic text-lg leading-none">@</span>
                <span>Threads Edukasi</span>
              </a>
            </div>
          </motion.div>

          {/* Contact List */}
          <motion.div variants={itemVariants} id="booking-list" className="space-y-4">
            
            <div className="flex items-center gap-2 mb-2 pl-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jadwal & Lokasi Praktik</h3>
            </div>
            
            {/* Hospitals */}
            {[
              { 
                name: "Charitas Hospital Palembang", 
                loc: "Jl. Jend. Sudirman", 
                tel: "0711353375", 
                icon: Hospital, 
                color: "bg-cyan-100 text-cyan-600",
                link: "https://charitashospital.com/ProfileDokter/id/321"
              },
              { 
                name: "RSU Hermina Palembang", 
                loc: "Basuki Rahmat", 
                tel: "1500488", 
                icon: Hospital, 
                color: "bg-pink-100 text-pink-600",
                link: "https://herminahospitals.com/id/doctors/dr-m-izwan-iqbal-tyasta-sp-o-g-fics"
              },
              { 
                name: "RSU Hermina OPI", 
                loc: "Jakabaring", 
                tel: "1500488", 
                icon: Hospital, 
                color: "bg-purple-100 text-purple-600",
                link: "https://www.instagram.com/p/DOFYzW6iX8N/?igsh=NWlyejh1OW4wd2N6"
              }
            ].map((hospital, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="glass-card p-4 rounded-2xl flex flex-col gap-3 group"
              >
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${hospital.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                      <hospital.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs md:text-sm mb-0.5">{hospital.name}</h4>
                      <div className="flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3 h-3" />
                        <p className="text-[10px] uppercase tracking-wide font-medium">{hospital.loc}</p>
                      </div>
                    </div>
                  </div>
                  <a 
                    href={`tel:${hospital.tel}`} 
                    className="w-10 h-10 rounded-full bg-white text-cyan-600 border border-cyan-100 flex items-center justify-center hover:bg-cyan-500 hover:text-white hover:border-cyan-500 shadow-sm transition-all duration-300"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
                
                <a 
                  href={hospital.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 bg-white/50 border border-white/60 rounded-xl text-[11px] font-bold text-slate-600 text-center hover:bg-white hover:text-cyan-600 hover:border-cyan-200 transition-all flex items-center justify-center gap-2"
                >
                  <CalendarCheck className="w-3 h-3" />
                  Lihat Jadwal & Profil
                </a>
              </motion.div>
            ))}

            {/* Clinic Accordion */}
            <div className="pt-2">
              <motion.button 
                onClick={() => setIsClinicsOpen(!isClinicsOpen)}
                whileHover={{ scale: 1.01 }}
                className="glass-card w-full p-4 rounded-2xl flex items-center justify-between group cursor-pointer bg-white/60"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-100 to-yellow-100 text-orange-500 flex items-center justify-center shadow-sm border border-white/50 group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-slate-800 text-xs md:text-sm tracking-tight">Praktik Klinik</h4>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">5 Lokasi Praktik</p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: isClinicsOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-slate-400 w-5 h-5" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {isClinicsOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2 pl-6 border-l-2 border-dashed border-cyan-200/50 ml-6 pr-1 pb-2">
                      {clinicList.map((clinic, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          className="bg-white/40 p-3 rounded-xl border border-white/60 flex justify-between items-center hover:bg-white/80 transition-colors"
                        >
                          <div>
                            <h5 className="font-bold text-slate-800 text-[11px] mb-0.5">{clinic.name}</h5>
                            <a href={clinic.instagramUrl} target="_blank" rel="noreferrer" className="text-[9px] text-pink-500 hover:underline font-medium flex items-center gap-1">
                              {clinic.instagram}
                            </a>
                          </div>
                          <div className="flex gap-1">
                            <a 
                              href={clinic.contactUrl} 
                              target="_blank" 
                              rel="noreferrer"
                              className={`px-2.5 py-1.5 ${clinic.color} rounded-lg text-[10px] font-bold hover:brightness-95 transition-all`}
                            >
                              {clinic.contact}
                            </a>
                            {clinic.contact2 && (
                              <a 
                                href={clinic.contactUrl2} 
                                target="_blank" 
                                rel="noreferrer"
                                className={`px-2.5 py-1.5 ${clinic.color} rounded-lg text-[10px] font-bold hover:brightness-95 transition-all`}
                              >
                                {clinic.contact2}
                              </a>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </motion.div>

          {/* Disclaimer */}
          <motion.div variants={itemVariants} className="mt-10 text-center px-4">
            <p className="text-[10px] text-slate-400 leading-relaxed italic font-medium bg-slate-50/50 p-3 rounded-xl border border-slate-100">
              Halaman ini bukan untuk keadaan darurat medis. Segera hubungi IGD terdekat atau 119 untuk kondisi gawat darurat.
            </p>
          </motion.div>
        </div>

      </motion.main>
      
      <motion.footer 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 text-slate-400 text-[10px] text-center font-medium pb-8 uppercase tracking-widest relative z-10"
      >
        <motion.span variants={itemVariants}>&copy; 2025 dr. M. Izwan Iqbal Tyasta, Sp.OG</motion.span>
      </motion.footer>

    </div>
  );
}
