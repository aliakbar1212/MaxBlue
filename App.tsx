
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Droplet, 
  Zap, 
  FileText,
  Download,
  Leaf,
  Package,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Activity,
  Award,
  Truck,
  Settings,
  Globe,
  Bus,
  Lock,
  Eye,
  Calendar,
  User,
  Building,
  Mail,
  BarChart3,
  ChevronDown
} from 'lucide-react';
import { submitQuery, getQueries, BulkOrderQuery } from './firebase';

// --- Types ---
type Page = 'home' | 'products' | 'showcase' | 'sustainability' | 'bulk-order' | 'admin';

// --- Image Fallback Component ---
const SafeImage = ({ src, alt, className, style }: { src: string, alt: string, className?: string, style?: React.CSSProperties }) => {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {loading && <div className="absolute inset-0 bg-gray-100 animate-pulse" />}
      <img
        src={error ? `https://images.unsplash.com/photo-1586191552066-d52dd1e3af86?q=80&w=1200` : src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
        }}
      />
    </div>
  );
};

// --- Sub-components: Common ---

const Navigation = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Range', value: 'products' },
    { label: 'Sustainability', value: 'sustainability' },
    { label: 'Showcase', value: 'showcase' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'py-4' : 'py-10'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between transition-all duration-700 px-8 py-4 rounded-[2rem] bg-[#003399]/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-white/10`}>
          <button onClick={() => setCurrentPage('home')} className="flex items-center group cursor-pointer">
            <img 
              src="https://iili.io/qrT69oP.png" 
              alt="MAXBlue Logo" 
              className={`transition-all duration-700 object-contain ${isScrolled ? 'h-8' : 'h-12'}`}
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/200x80?text=MAXBlue";
              }}
            />
          </button>
          
          <div className="hidden lg:flex items-center space-x-2">
            {navLinks.map((link) => (
              <button 
                key={link.value}
                onClick={() => setCurrentPage(link.value)}
                className={`px-8 py-3 rounded-full transition-all text-[11px] font-black uppercase tracking-[0.2em] ${currentPage === link.value ? 'bg-royal-blue text-white shadow-lg shadow-royal-blue/20' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setCurrentPage('bulk-order')}
            className="bg-vibrant-red text-white px-10 py-4 rounded-full text-[11px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-vibrant-red/30"
          >
            Bulk Order
          </button>
        </div>
      </div>
    </nav>
  );
};

// --- Page: Home ---

const Hero = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 overflow-hidden bg-[#F8F9FA]">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center space-x-3 mb-10">
            <span className="w-12 h-[2px] bg-royal-blue"></span>
            <span className="text-royal-blue text-[11px] font-black uppercase tracking-[0.4em]">
              Prime Diesel Technology
            </span>
          </div>
          <h1 className="text-8xl md:text-[9rem] font-black tracking-[-0.04em] text-gray-900 leading-[0.85] mb-10">
            MAXBlue<br />
            <span className="text-royal-blue">Elite<br />Fleet.</span>
          </h1>
          <p className="text-2xl text-gray-400 max-w-lg mb-14 font-light leading-tight">
            High-purity urea solutions specifically balanced for the extreme demands of heavy-duty trucks and diesel coasters. Now available in precision 10L bottles.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-8">
            <button onClick={() => setCurrentPage('products')} className="bg-gray-900 text-white px-12 py-6 rounded-[2rem] text-xs font-black uppercase tracking-widest hover:bg-royal-blue transition-all group flex items-center shadow-2xl shadow-black/10">
              <span>Explore Fleet Range</span>
              <ArrowRight size={20} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </button>
            <div className="flex flex-col space-y-2">
                <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-4 border-[#F8F9FA] bg-gray-200 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+30}`} alt="user" />
                    </div>
                    ))}
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Trusted by 12k+ Carriers</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.12)]">
            <SafeImage 
              src="https://iili.io/qrukfFR.png" 
              alt="MAXBlue Elite Product" 
              className="w-full h-auto brightness-110 hover:scale-105 transition-transform duration-[5s]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end">
                <div className="text-white">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">SCR Status</p>
                    <h4 className="text-3xl font-black italic uppercase tracking-wider">Operational</h4>
                </div>
                <div className="bg-white/20 backdrop-blur-xl p-4 rounded-2xl border border-white/30 text-white">
                    <Activity size={24} />
                </div>
            </div>
          </div>
          
          <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-royal-blue/5 blur-[150px] rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

const HomePage = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <Hero setCurrentPage={setCurrentPage} />
    
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative rounded-[4rem] overflow-hidden shadow-2xl aspect-[21/9]"
        >
          <SafeImage 
            src="/Banner 1.png" 
            alt="MAXBlue Premium Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent flex items-center p-20">
            <div className="max-w-xl text-white">
              <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase">The New Standard.</h2>
              <p className="text-xl font-light opacity-80 mb-10 leading-relaxed">
                Engineered for maximum efficiency and zero crystallization. Experience the elite performance of MAXBlue.
              </p>
              <button className="bg-white text-black px-10 py-4 rounded-full text-[11px] font-black uppercase tracking-widest hover:bg-royal-blue hover:text-white transition-all">
                Learn More
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    
    <section className="py-40 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-32">
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-royal-blue mb-8">Industrial Performance</h2>
            <p className="text-7xl font-black text-gray-900 tracking-tighter leading-none">Built for Heavy Machinery.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-12 group overflow-hidden rounded-[4rem] bg-gray-50 relative aspect-[21/9] mb-8">
            <SafeImage 
              src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2400" 
              alt="Heavy Duty Passenger Coaster" 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[2s]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent flex items-center p-20">
              <div className="max-w-xl">
                <Bus size={48} className="text-white mb-8" />
                <h3 className="text-5xl font-black text-white mb-6 leading-tight">Coaster & Coach Specialized.</h3>
                <p className="text-gray-200 text-lg font-light leading-relaxed mb-10">
                  Ensuring smooth transit for municipal fleets and long-haul coaster services with maximum catalyst protection.
                </p>
                <button className="text-white text-xs font-black uppercase tracking-widest border-b-2 border-white/30 pb-2 hover:border-white transition-all">
                  View Case Studies
                </button>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-5 bg-[#1C1C1E] rounded-[4rem] p-16 text-white flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-default">
            <div>
              <Award size={64} className="text-royal-blue mb-10" />
              <h3 className="text-4xl font-black mb-6">Logistics Gold Standard.</h3>
              <p className="text-gray-400 font-light text-lg leading-relaxed">
                The preferred choice for cross-border freight fleets requiring absolute urea consistency.
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-12">
                <div className="h-[1px] flex-grow bg-white/10"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 tracking-widest">ISO 22241 COMPLIANT</span>
            </div>
          </div>

          <div className="md:col-span-7 group overflow-hidden rounded-[4rem] bg-gray-50 relative min-h-[500px]">
             <SafeImage 
              src="https://images.unsplash.com/photo-1530047625168-4b29bf92723c?auto=format&fit=crop&q=80&w=1600" 
              alt="Diesel Engine Component" 
              className="w-full h-full object-cover grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-[3s]"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
            <div className="absolute top-12 left-12 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full flex items-center space-x-3 shadow-xl">
                <Settings className="text-royal-blue animate-spin-slow" size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest">Advanced Urea Distillation</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-40 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-20">
                <div className="lg:w-1/2 relative">
                    <div className="rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/3]">
                        <SafeImage 
                            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200" 
                            alt="Fleet of Commercial Trucks" 
                            className="w-full h-full"
                        />
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-vibrant-red rounded-[3rem] p-8 flex flex-col justify-center text-white shadow-2xl">
                        <span className="text-5xl font-black mb-2">99%</span>
                        <span className="text-[10px] font-black uppercase tracking-widest leading-none">Purity Grade</span>
                    </div>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="text-6xl font-black tracking-tighter mb-10 leading-[0.9]">Designed for those who keep the world moving.</h2>
                    <p className="text-xl text-gray-500 font-light leading-relaxed mb-12">
                        MAXBlue prime solution eliminates urea crystallization, keeping your trucks on the road longer and your coasters running cleaner.
                    </p>
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h5 className="text-5xl font-black text-gray-900 mb-2">0.01%</h5>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Mineral Residue</p>
                        </div>
                        <div>
                            <h5 className="text-5xl font-black text-gray-900 mb-2">Euro 6</h5>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Ready Certification</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  </motion.div>
);

// --- Page: Products ---

const ProductsPage = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  const skus = [
    { name: "Elite 10L Single", cap: "Precision-sealed high-purity bottle", image: "https://images.unsplash.com/photo-1544265852-a41585532891?auto=format&fit=crop&q=80&w=800", category: "INDIVIDUAL" },
    { name: "Logistics 10-Pack", cap: "Fleet-ready multi-bottle carrier", image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800", category: "FLEET" },
    { name: "Display Case (20)", cap: "Retail-optimized presentation unit", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800", category: "RETAIL" },
    { name: "Master Pallet (100)", cap: "Bulk distribution standard", image: "https://images.unsplash.com/photo-1605330441243-424269929853?auto=format&fit=crop&q=80&w=800", category: "DISTRIBUTION" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="pt-48 pb-32 bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
          <div className="max-w-4xl mb-24">
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-royal-blue mb-8">Supply Range</h2>
            <h1 className="text-8xl font-black text-gray-900 tracking-tighter leading-[0.85] mb-10">Precision scaling.</h1>
            <p className="text-2xl text-gray-500 font-light max-w-2xl">Tailored bottle delivery systems for national logistics fleets and municipal transit hubs.</p>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {skus.map((sku, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="group cursor-pointer"
              onClick={() => setCurrentPage('bulk-order')}
            >
              <div className="aspect-[16/10] rounded-[4rem] overflow-hidden bg-white shadow-[0_40px_80px_rgba(0,0,0,0.06)] mb-10 relative">
                <SafeImage 
                  src={sku.image} 
                  alt={sku.name} 
                  className="w-full h-full grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000" 
                />
                <div className="absolute bottom-10 left-10 bg-white/95 backdrop-blur-md px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl">
                  {sku.category}
                </div>
              </div>
              <div className="flex justify-between items-end px-6">
                <div>
                  <h3 className="text-4xl font-black text-gray-900 group-hover:text-royal-blue transition-colors mb-4">{sku.name}</h3>
                  <p className="text-gray-400 font-black uppercase text-[10px] tracking-[0.3em]">{sku.cap}</p>
                </div>
                <div className="w-16 h-16 bg-gray-900 text-white rounded-full flex items-center justify-center group-hover:bg-royal-blue transition-all transform group-hover:rotate-45 shadow-xl">
                  <ArrowRight size={28} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Page: Showcase ---

const ShowcasePage = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  const showcaseImages = [
    {
      url: "https://iili.io/qruk3MJ.png",
      title: "Precision Engineering",
      category: "Manufacturing"
    },
    {
      url: "https://iili.io/qrukYS2.png",
      title: "Sustainable Future",
      category: "Environment"
    },
    {
      url: "https://iili.io/qruk2na.png",
      title: "Logistics Excellence",
      category: "Distribution"
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-48 pb-32 min-h-screen bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24">
          <h1 className="text-8xl font-black text-white mb-10 tracking-tighter leading-none">Visual Excellence.</h1>
          <p className="text-2xl text-gray-500 font-light leading-snug">
            A photographic journey through the MAXBlue™ ecosystem. From high-purity production to global fleet integration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {showcaseImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative group overflow-hidden rounded-[3rem] bg-gray-900 aspect-[3/4] cursor-pointer"
              onClick={() => setCurrentPage('bulk-order')}
            >
              <SafeImage 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-12 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] font-black text-royal-blue uppercase tracking-[0.4em] mb-4 block">{img.category}</span>
                <h3 className="text-4xl font-black text-white tracking-tight">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Page: Bulk Order ---

const BulkOrderPage = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    volume: '',
    requirements: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitQuery(formData);
      setSubmitted(true);
    } catch (error) {
      alert('Failed to submit request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="pt-64 pb-32 min-h-screen bg-white flex flex-col items-center justify-center text-center px-6"
      >
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-8">
          <Shield size={48} />
        </div>
        <h1 className="text-6xl font-black text-gray-900 mb-6 tracking-tighter">Order Received.</h1>
        <p className="text-xl text-gray-500 font-light max-w-md mb-12">
          Our logistics team has been notified. A dedicated account manager will contact you within 2 hours to finalize your bulk supply agreement.
        </p>
        <button 
          onClick={() => setCurrentPage('home')} 
          className="bg-gray-900 text-white px-12 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-royal-blue transition-all"
        >
          Return to Dashboard
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="pt-48 pb-32 min-h-screen bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-royal-blue mb-8">Enterprise Supply</h2>
            <h1 className="text-8xl font-black text-gray-900 tracking-tighter leading-[0.85] mb-10">Bulk Logistics Portal.</h1>
            <p className="text-2xl text-gray-400 font-light max-w-lg mb-16 leading-snug">
              Streamlined procurement for national carriers, municipal transit, and industrial hubs. Secure your precision 10L bottle supply chain today.
            </p>
            
            <div className="space-y-8">
              {[
                { icon: <Truck className="text-royal-blue" />, title: "Priority Dispatch", desc: "Bulk orders receive dedicated logistics priority with 24/7 tracking." },
                { icon: <Shield className="text-royal-blue" />, title: "Quality Guarantee", desc: "Every bulk shipment includes a batch-specific ISO 22241 certificate." },
                { icon: <Globe className="text-royal-blue" />, title: "Global Reach", desc: "Direct tanker delivery to any port or depot across the continent." }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-gray-400 font-light text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-16 rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.05)] border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-royal-blue transition-all outline-none text-sm font-medium" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Company Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.companyName}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-royal-blue transition-all outline-none text-sm font-medium" 
                    placeholder="Logistics Corp" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Corporate Email</label>
                <input 
                  required 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-royal-blue transition-all outline-none text-sm font-medium" 
                  placeholder="john@company.com" 
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Estimated Monthly Volume (10L Bottles)</label>
                <div className="relative">
                  <input 
                    required 
                    type="number" 
                    value={formData.volume}
                    onChange={(e) => setFormData({...formData, volume: e.target.value})}
                    className="w-full bg-gray-50 border-none rounded-2xl pl-6 pr-24 py-4 focus:ring-2 focus:ring-royal-blue transition-all outline-none text-sm font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" 
                    placeholder="Enter number of bottles" 
                    min="1"
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-[10px] font-black uppercase">
                    Bottles
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Additional Requirements</label>
                <textarea 
                  value={formData.requirements}
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl px-6 py-8 focus:ring-2 focus:ring-royal-blue transition-all outline-none text-sm font-medium min-h-[150px]" 
                  placeholder="Tell us about your fleet needs..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gray-900 text-white py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] hover:bg-royal-blue transition-all shadow-xl shadow-black/10 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Order Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Page: Admin ---

const AdminPage = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  const [passcode, setPasscode] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [queries, setQueries] = useState<BulkOrderQuery[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === '1214') {
      setIsAuthorized(true);
      fetchQueries();
    } else {
      setError('Invalid passcode');
    }
  };

  const fetchQueries = async () => {
    setLoading(true);
    try {
      const data = await getQueries();
      setQueries(data);
    } catch (err) {
      setError('Failed to fetch queries');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthorized) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-48 pb-32 min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="bg-white/5 backdrop-blur-xl p-16 rounded-[4rem] border border-white/10 w-full max-w-md text-center">
          <div className="w-20 h-20 bg-royal-blue/20 rounded-3xl flex items-center justify-center mx-auto mb-10">
            <Lock className="text-royal-blue" size={32} />
          </div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tight">Admin Access</h1>
          <p className="text-gray-500 mb-12 font-light">Enter the security passcode to view enterprise queries.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password" 
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white text-center text-2xl tracking-[1em] focus:ring-2 focus:ring-royal-blue transition-all outline-none"
              placeholder="••••"
              maxLength={4}
            />
            {error && <p className="text-vibrant-red text-xs font-bold uppercase tracking-widest">{error}</p>}
            <button type="submit" className="w-full bg-royal-blue text-white py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] hover:scale-105 transition-all">
              Unlock Portal
            </button>
          </form>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-48 pb-32 min-h-screen bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <div>
            <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-royal-blue mb-8">Internal Portal</h2>
            <h1 className="text-7xl font-black text-gray-900 tracking-tighter leading-none">Enterprise Queries.</h1>
          </div>
          <div className="flex space-x-4">
            <button onClick={fetchQueries} className="p-4 bg-white rounded-2xl shadow-lg hover:bg-gray-50 transition-all">
              <Activity size={24} className="text-royal-blue" />
            </button>
            <button onClick={() => setIsAuthorized(false)} className="p-4 bg-gray-900 text-white rounded-2xl shadow-lg hover:bg-black transition-all">
              <Lock size={24} />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-40">
            <div className="w-12 h-12 border-4 border-royal-blue border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8">
            {queries.length === 0 ? (
              <div className="bg-white p-20 rounded-[4rem] text-center border border-gray-100">
                <p className="text-gray-400 text-xl font-light">No queries received yet.</p>
              </div>
            ) : (
              queries.map((q) => (
                <motion.div 
                  key={q.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-12 rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-gray-100 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-all"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <User size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Contact</p>
                          <h4 className="font-black text-gray-900">{q.fullName}</h4>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <Building size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Company</p>
                          <h4 className="font-black text-gray-900">{q.companyName}</h4>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <Mail size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Email</p>
                          <h4 className="font-black text-gray-900">{q.email}</h4>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <BarChart3 size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Volume</p>
                          <h4 className="font-black text-gray-900">{q.volume}</h4>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-2 bg-gray-50 p-8 rounded-3xl">
                      <div className="flex justify-between items-start mb-4">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Requirements</p>
                        <div className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                          <Calendar size={12} className="mr-2" />
                          {q.createdAt.toDate().toLocaleDateString()}
                        </div>
                      </div>
                      <p className="text-gray-600 font-light leading-relaxed">{q.requirements || 'No additional requirements provided.'}</p>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// --- Page: Sustainability ---

const SustainabilityPage = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-48 pb-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[5rem] overflow-hidden aspect-[21/9] mb-32 group shadow-[0_50px_100px_rgba(0,0,0,0.1)]">
          <SafeImage 
            src="https://images.unsplash.com/photo-1464851707681-f9d5fdaccea8?auto=format&fit=crop&q=80&w=2400" 
            alt="Clean Highway Logistics" 
            className="w-full h-full opacity-100 group-hover:scale-105 transition-transform duration-[5s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-20">
            <h1 className="text-8xl font-black text-white mb-8 tracking-tighter leading-none">Clean Air Logistics.</h1>
            <p className="text-3xl text-gray-300 font-light max-w-3xl leading-snug">
              Ensuring the heavy-duty vehicles of today don't compromise the air of tomorrow. 90% NOx reduction for every mile.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-7xl mx-auto">
          {[
            { 
              icon: <Leaf className="text-green-500" size={48} />, 
              title: "90% NOx Neutral", 
              desc: "Pure ammonia conversion that turns harmful emissions into harmless nitrogen and water vapor for industrial fleets." 
            },
            { 
              icon: <Droplet className="text-blue-500" size={48} />, 
              title: "Zero Waste Pure", 
              desc: "Our de-ionization plants utilize high-efficiency solar energy to produce the purest bottle-grade solutions available." 
            },
            { 
              icon: <Package className="text-red-500" size={48} />, 
              title: "Circular Supply", 
              desc: "Bulk IBC Titan Totes are reclaimed and recycled in a closed-loop system, minimizing logistical waste." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-16 rounded-[4rem] hover:bg-white hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] transition-all">
              <div className="mb-10">{item.icon}</div>
              <h3 className="text-3xl font-black text-gray-900 mb-6">{item.title}</h3>
              <p className="text-gray-500 text-lg font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage setCurrentPage={setCurrentPage} />;
      case 'products': return <ProductsPage setCurrentPage={setCurrentPage} />;
      case 'showcase': return <ShowcasePage setCurrentPage={setCurrentPage} />;
      case 'sustainability': return <SustainabilityPage />;
      case 'bulk-order': return <BulkOrderPage setCurrentPage={setCurrentPage} />;
      case 'admin': return <AdminPage setCurrentPage={setCurrentPage} />;
      default: return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="relative selection:bg-royal-blue/20 selection:text-royal-blue min-h-screen bg-[#F8F9FA]">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
      
      <footer className="bg-[#111111] text-white pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-20 pb-32 border-b border-white/5">
            <div className="lg:col-span-2">
              <img src="https://iili.io/qrT69oP.png" alt="MAXBlue Logo" className="h-32 w-auto object-contain mb-12" />
              <p className="text-gray-500 max-w-md mb-16 font-light text-xl leading-relaxed">
                Driving industrial excellence through high-purity urea solutions. The trusted choice for long-haul carriers and municipal coasters.
              </p>
              <div className="flex space-x-6">
                <span className="px-6 py-3 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">DIN 70070 CERTIFIED</span>
                <span className="px-6 py-3 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">EU EURO 6 READY</span>
              </div>
            </div>
            
            <div>
              <h5 className="font-black mb-10 uppercase text-[11px] tracking-[0.5em] text-gray-600">Carrier Ops</h5>
              <ul className="space-y-6 text-lg text-gray-400 font-light">
                <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors">Elite Solutions</button></li>
                <li><button onClick={() => setCurrentPage('sustainability')} className="hover:text-white transition-colors">Sustainability Hub</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Partner Network</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-black mb-10 uppercase text-[11px] tracking-[0.5em] text-gray-600">Technical Hub</h5>
              <ul className="space-y-6 text-lg text-gray-400 font-light">
                <li><button onClick={() => setCurrentPage('showcase')} className="hover:text-white transition-colors">Visual Showcase</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Fleet Calibration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">SDS Library</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-black mb-10 uppercase text-[11px] tracking-[0.5em] text-gray-600">Company</h5>
              <ul className="space-y-6 text-lg text-gray-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-20 text-[11px] text-gray-600 font-black tracking-[0.4em] uppercase">
            <p>© 2026 MAXBlue™. A POWERFUL DURATECH BRAND.</p>
            <div className="flex space-x-16 mt-10 md:mt-0">
              <button onClick={() => setCurrentPage('admin')} className="hover:text-white transition-colors">Admin Portal</button>
              <a href="#" className="hover:text-white transition-colors">Global Logistics</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
