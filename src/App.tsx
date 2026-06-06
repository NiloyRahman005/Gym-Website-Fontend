import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Dumbbell, 
  Trophy, 
  Users, 
  Clock, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter,
  Check,
  ShoppingBag,
  X,
  Award,
  Zap,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<{
    name: string;
    price: string;
    desc: string;
    image: string;
    stats: string[];
  } | null>(null);

  const products = [
    {
      name: "Iron Whey Pro",
      price: "৳7500",
      desc: "Pure isolate formula with 28g protein per scoop. Zero sugar, maximum recovery.",
      image: "https://img.freepik.com/free-photo/protein-gym_23-2151980072.jpg?semt=ais_hybrid&w=740&q=80",
      stats: ["28g Protein", "6.5g BCAA", "Zero Sugar"]
    },
    {
      name: "Red Pre-Ignite",
      price: "৳4200",
      desc: "High-stimulant formula for explosive energy and cognitive focus during peak sets.",
      image: "https://img.freepik.com/free-photo/protein-gym_23-2151980058.jpg?semt=ais_hybrid&w=740&q=80",
      stats: ["400mg Caffeine", "3g Beta-Alanine", "Laser Focus"]
    },
    {
      name: "BCAA Archive",
      price: "৳3200",
      desc: "Intra-workout hydration and muscle sparing electrolytes for prolonged endurance.",
      image: "https://t4.ftcdn.net/jpg/01/72/03/01/360_F_172030168_WNKdssznyMZo9Nw1jJSAIfZZMXCkZMsw.jpg",
      stats: ["2:1:1 Ratio", "Electrolytes", "Fast Absorption"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col p-6 md:p-10">
      {/* Header Section */}
      <header className="flex justify-between items-start mb-8 z-50">
        <div className="flex flex-col">
          <span className="text-primary font-bold tracking-[0.3em] text-[10px] uppercase mb-1">Red Gym Performance</span>
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">IRON ARCHIVE</h2>
        </div>
        <nav className="hidden lg:flex space-x-10 text-[10px] font-bold uppercase tracking-[0.2em] pt-2">
          <a href="#programs" className="hover:text-primary transition-colors">Programs</a>
          <a href="#trainers" className="hover:text-primary transition-colors">Trainers</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <Button variant="link" className="p-0 h-auto font-bold uppercase tracking-[0.2em] text-[10px] bg-primary text-primary-foreground px-4 py-1 -mt-1 hover:no-underline">
            Join Now
          </Button>
        </nav>
      </header>

      {/* Main Content Section */}
      <main className="relative min-h-screen flex items-center overflow-hidden grid-bg">
        {/* Background Video - High Clarity */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10" /> {/* Darker Fade */}
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-70"
          >
            <source src="https://media.istockphoto.com/id/824186510/video/below-view-of-athletic-people-jogging-on-treadmills-in-a-gym-slow-motion.mp4?s=mp4-640x640-is&k=20&c=du20ir1EFNt4ZZTv6ucH80k2nTXnsMuojTH6GQxAK8E=" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
          {/* Left Side: Typography */}
          <div className="flex-1 flex flex-col justify-center py-20 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="giant-text text-primary leading-[0.7] -ml-2 mb-2 drop-shadow-2xl">
                UNREAL
              </h1>
              <h1 className="giant-text outline-text leading-[0.7] -ml-2 mb-12 drop-shadow-lg">
                RESULTS
              </h1>
              
              {/* Info Grid - Integrated into Sidebar/Flow */}
              <div className="grid grid-cols-2 gap-x-12 gap-y-8 max-w-lg">
                {[
                  { id: "01", label: "Discipline", text: "Customized periodization." },
                  { id: "02", label: "Environment", text: "12,000 sq ft world-class space." }
                ].map((stat, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="stat-border-top border-white/20"
                  >
                    <div className="text-primary text-lg font-black mb-1 hover:animate-pulse">/{stat.id}</div>
                    <p className="text-[10px] uppercase tracking-tighter opacity-70 font-bold leading-tight">
                      {stat.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: Visual Rail / Branding */}
          <div className="hidden lg:flex flex-col items-end pt-32 h-full self-start">
            <div className="vertical-rail text-[10px] uppercase tracking-[0.6em] opacity-40 font-black mb-16 h-48">
              IRON ARCHIVE — MMXXIV — NY — USA
            </div>
            <div className="w-px h-32 bg-primary/50 relative">
               <div className="absolute bottom-0 w-8 h-8 rounded-full border border-primary flex items-center justify-center -left-4">
                  <div className="w-1 h-1 bg-primary rounded-full animate-ping" />
               </div>
            </div>
          </div>
        </div>

        {/* Floating Call to Action */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-12 right-12 z-30 flex flex-col items-center group cursor-pointer"
        >
          <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary transition-all duration-500 bg-black/20 backdrop-blur-sm group-hover:scale-110">
            <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform group-hover:text-primary" />
          </div>
          <span className="mt-4 text-[9px] font-black uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-opacity">Enter Arena</span>
        </motion.div>
      </main>

      {/* Opening Hours Section - Brutalist Style */}
      <section className="py-24 px-6 md:px-10 border-t border-white/5 bg-white/[0.02]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-6">OPERATIONAL<br />STATUS /</h2>
            <p className="text-xs uppercase tracking-widest opacity-40 font-bold leading-relaxed max-w-sm">
              We operate on a zero-friction model. Your training does not wait for a clock. Elite access provided 365 days a year.
            </p>
          </div>
          
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border border-white/5">
            <div className="bg-background p-12 flex flex-col justify-center border-r border-white/5 relative group overflow-hidden">
              <div className="absolute top-0 right-0 p-4 text-[10px] font-black opacity-10 group-hover:opacity-100 transition-opacity">07_DAYS</div>
              <span className="text-[120px] font-black italic text-primary leading-none tracking-tighter mb-2">07</span>
              <span className="text-sm font-black uppercase tracking-[0.4em] opacity-60">Days A Week</span>
              <div className="mt-6 h-1 w-12 bg-primary"></div>
            </div>
            
            <div className="bg-background p-12 flex flex-col justify-center relative group overflow-hidden">
               <div className="absolute top-0 right-0 p-4 text-[10px] font-black opacity-10 group-hover:opacity-100 transition-opacity">24_HRS</div>
              <span className="text-[120px] font-black italic outline-text leading-none tracking-tighter mb-2">24</span>
              <span className="text-sm font-black uppercase tracking-[0.4em] opacity-60">Hours Per Day</span>
              <div className="mt-6 h-1 w-12 bg-white/20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section (Adjusted to new design style) */}
      <section id="programs" className="py-24 border-t border-white/5">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter">THE MISSION /</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 shadow-2xl bg-white/5">
          {[
            { title: "Powerlifting", desc: "Technique protocols." },
            { title: "Hypertrophy", desc: "Physiological growth." },
            { title: "Performance", desc: "Athletic conditioning." }
          ].map((prog, idx) => (
            <div key={idx} className="p-8 border border-white/5 hover:bg-primary transition-all group cursor-pointer">
              <span className="text-[10px] font-bold opacity-30 mb-8 block">PROGRAM_{idx + 1}</span>
              <h3 className="text-2xl font-black uppercase italic mb-4 group-hover:text-black">{prog.title}</h3>
              <p className="text-xs uppercase tracking-wider opacity-50 group-hover:text-black/70 mb-10">{prog.desc}</p>
              <ChevronRight className="w-6 h-6 opacity-20 group-hover:opacity-100 group-hover:text-black translate-x-0 group-hover:translate-x-2 transition-all" />
            </div>
          ))}
        </div>
      </section>

      {/* Divisions Section - Male & Female Separate */}
      <section className="py-24 border-t border-white/5 overflow-hidden">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter">THE DIVISIONS /</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Male Division */}
          <div className="relative group overflow-hidden bg-white/[0.02] p-12 border border-white/5">
             <div className="mb-12">
               <span className="text-[10px] font-bold tracking-[0.4em] text-primary uppercase mb-4 block">Section_01</span>
               <h3 className="text-8xl md:text-9xl font-black italic outline-text tracking-tighter group-hover:text-primary transition-all duration-500">MALE</h3>
             </div>
             <p className="text-sm uppercase tracking-widest opacity-40 font-bold leading-relaxed max-w-sm mb-12">
               Engineered for raw power. Features 20+ custom racks, calibrated plates, and specialized machines tuned for maximum output.
             </p>
             <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary border-b border-primary w-fit pb-1 cursor-pointer">
               Explore Iron Zone <ChevronRight className="w-3 h-3" />
             </div>
          </div>

          {/* Female Division */}
          <div className="relative group overflow-hidden bg-white/[0.02] p-12 border border-white/5">
             <div className="mb-12">
               <span className="text-[10px] font-bold tracking-[0.4em] text-primary uppercase mb-4 block">Section_02</span>
               <h3 className="text-8xl md:text-9xl font-black italic outline-text tracking-tighter group-hover:text-primary transition-all duration-500 uppercase">Female</h3>
             </div>
             <p className="text-sm uppercase tracking-widest opacity-40 font-bold leading-relaxed max-w-sm mb-12">
               The Private Sanctuary. Full stack of dedicated strength equipment, mobility suites, and a specialized community space for total focus.
             </p>
             <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary border-b border-primary w-fit pb-1 cursor-pointer">
               Explore Sanctuary <ChevronRight className="w-3 h-3" />
             </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery - Masonry Design */}
      <section className="py-24 border-t border-white/5 bg-black">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter shrink-0">IRON GALLERY /</h2>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-30 italic hidden md:block">CAPTURED PERFORMANCE_MMXXIV</span>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {[
            { url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800", label: "Protocol_A" },
            { url: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800", label: "Compound_Structure" },
            { url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800", label: "Isolation_Tech" },
            { url: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800", label: "Hypertrophy_Lab" },
            { url: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800", label: "Raw_Output" },
            { url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800", label: "Strength_Core" },
          ].map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 0.98 }}
              className="relative break-inside-avoid group cursor-crosshair overflow-hidden border border-white/5"
            >
              <img 
                src={img.url} 
                alt={img.label}
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <span className="text-[10px] font-black bg-primary text-black px-2 py-1 uppercase">{img.label}</span>
              </div>
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-10 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trainers Section - The Architects of Iron */}
      <section id="trainers" className="py-24 border-t border-white/5 bg-zinc-950/20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter shrink-0">THE ARCHITECTS /</h2>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-1">Elite Coaching Staff</span>
            <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.3em]">Performance Masters</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            {
              name: "Victor 'Iron' Voss",
              role: "Head Performance Architect",
              image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800",
              bio: "Specializing in biomechanical optimization and raw power output. Over 15 years of elite strength coaching.",
              achievements: ["IFBB Pro Cardholder", "Kinesiology Master", "National Powerlifting Champion"]
            },
            {
              name: "Sarah 'Steel' Thorne",
              role: "Hypertrophy Specialist",
              image: "https://images.unsplash.com/photo-1548690312-e3b507d17a12?q=80&w=800",
              bio: "Dedicated to the science of aesthetic engineering. Expert in nutritional cycling and muscle symmetry.",
              achievements: ["Certified PN2 Nutritionist", "Bikini Pro Athlete", "10+ Years Bodybuilding Experience"]
            },
            {
              name: "Marcus 'Cutter' Kane",
              role: "Mobility & Conditioning Lead",
              image: "https://images.unsplash.com/photo-1491752346130-383b9c48afb0?q=80&w=800",
              bio: "Fusing functional mobility with intense metabolic conditioning to create resilient, high-speed machines.",
              achievements: ["CrossFit L3 Trainer", "Olympic Weightlifting Coach", "Tactical Fitness Expert"]
            }
          ].map((trainer, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="aspect-[3/4] overflow-hidden bg-black relative border border-white/5 mb-8">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-60 group-hover:opacity-100 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary block mb-2">{trainer.role}</span>
                  <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">{trainer.name.split(' ')[0]}<br />{trainer.name.split(' ').slice(1).join(' ')}</h3>
                </div>
              </div>

              <div className="flex flex-col flex-1 px-4">
                <p className="text-[11px] font-bold uppercase tracking-widest opacity-40 leading-relaxed mb-8">
                  {trainer.bio}
                </p>
                
                <div className="mt-auto space-y-4">
                  <div className="flex items-center gap-2">
                    <Award className="w-3 h-3 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/50">Core Achievements /</span>
                  </div>
                  <div className="space-y-3">
                    {trainer.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center gap-3 group/item">
                        <div className="w-1 h-1 bg-primary rounded-full group-hover/item:scale-150 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-tight opacity-70 group-hover/item:opacity-100 transition-opacity">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-2 -right-2 w-16 h-16 border-r border-b border-primary/20 pointer-events-none group-hover:border-primary/60 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Fuel Lab Section - Product Marketing */}
      <section id="fuel-lab" className="py-24 border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter shrink-0">THE FUEL LAB /</h2>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-1">Performance Nutrition</span>
            <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.3em]">Direct From Archive</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer border border-white/5 bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-all"
            >
              <div className="aspect-square mb-8 overflow-hidden bg-black relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-primary text-black text-[9px] font-black px-3 py-1 uppercase tracking-tighter">In Stock</div>
              </div>
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-black uppercase italic tracking-tight">{product.name}</h3>
                <span className="text-primary font-black italic">{product.price}</span>
              </div>
              
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary border-b border-primary w-fit pb-1 group-hover:gap-4 transition-all">
                 View Details <ShoppingBag className="w-3 h-3" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section (Brutalist style) */}
      <section id="pricing" className="py-24 bg-primary/5 p-10 -mx-10 mt-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
             <h2 className="text-5xl font-black uppercase italic tracking-tighter">SELECT<br />ACCESS</h2>
             <div className="flex flex-col items-start md:items-end">
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-2">Membership Protocol</span>
               <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.3em]">Billed in BDT (Taka)</span>
             </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
            {/* Regular Plan - Backward */}
            <div className="border border-white/10 p-8 py-14 min-h-[580px] flex flex-col hover:border-primary transition-all bg-background relative overflow-hidden group opacity-80 hover:opacity-100 md:scale-95 origin-right">
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-2">Tier_01 / Regular</span>
              <div className="text-4xl font-black mb-1 italic">MONTHLY</div>
              <p className="text-[10px] uppercase font-bold opacity-30 mb-8">+ ADMISSION CHARGE APPLY</p>
              
              <ul className="space-y-3 mb-10">
                {["Elite Equipment Access", "Personalized Locker", "Water Station Access", "Iron Zone Induction"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-tight opacity-60">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10 border-t border-white/5">
                <Button variant="outline" className="w-full rounded-none border-white/20 uppercase font-black tracking-[0.2em] text-[10px] h-12 hover:bg-primary hover:text-black hover:border-primary transition-all">
                  Get Started
                </Button>
              </div>
            </div>

            {/* Gold Plan - FORWARD / MIDDLE */}
            <div className="border-2 border-primary p-10 flex flex-col bg-background relative overflow-hidden group z-10 md:scale-110 shadow-[0_20px_80px_rgba(255,0,0,0.25)] ring-1 ring-primary/20">
              <div className="absolute top-0 right-0 bg-primary text-black text-[9px] font-black px-4 py-1 uppercase tracking-tighter">Elite Value</div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Tier_03 / Gold</span>
              <div className="text-5xl font-black mb-1 italic">৳4200</div>
              <div className="text-[10px] font-black uppercase text-primary mb-1">04 Months Total</div>
              <p className="text-[10px] uppercase font-bold opacity-30 mb-8 mt-2">NO EXTRA ADMISSION CHARGE</p>
              
              <ul className="space-y-4 mb-10">
                {["Universal Branch Access", "Nutrition Performance Pack", "Custom Training Protocol", "Hyperbaric Chamber Use", "Post-Workout Recovery Shake", "Priority Entry Status"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-primary fill-primary/20" />
                    <span className="text-[11px] font-black uppercase tracking-tight text-primary">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10 border-t border-white/5">
                <Button className="w-full rounded-none bg-primary text-black uppercase font-black tracking-[0.2em] text-[10px] h-12 hover:bg-white hover:text-black transition-all">
                  Claim Gold Tier
                </Button>
              </div>
            </div>

            {/* Platinum Plan - Backward */}
            <div className="border border-white/10 p-8 py-14 min-h-[580px] flex flex-col hover:border-primary transition-all bg-background relative overflow-hidden group opacity-80 hover:opacity-100 md:scale-95 origin-left">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2">Tier_02 / Platinum</span>
              <div className="text-4xl font-black mb-1 italic uppercase underline decoration-primary decoration-4 underline-offset-8">03 Months</div>
              <p className="text-[10px] uppercase font-bold opacity-30 mb-8 mt-4">Focused Performance Cycle</p>
              
              <ul className="space-y-3 mb-10">
                {["All Iron Zone Access", "Recovery Zone (Cryo)", "Steam & Sauna Entry", "Digital Performance Tracking", "Full Towel Service"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-3 h-3 text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-tight text-white">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10 border-t border-white/5">
                <Button variant="outline" className="w-full rounded-none border-white/20 uppercase font-black tracking-[0.2em] text-[10px] h-12 hover:bg-primary hover:text-black hover:border-primary transition-all">
                  Request Access
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intel Logs Section - Blog / Knowledge Base */}
      <section id="intel" className="py-24 border-t border-white/5 bg-zinc-950/40">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-4xl font-black uppercase italic tracking-tighter shrink-0">INTEL LOGS /</h2>
            <div className="flex-1 h-px bg-white/10"></div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-1">Knowledge Archive</span>
            <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.3em]">Scientific Performance</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {[
            {
              title: "The Science of Neural Adaptation",
              date: "APR 18 / 2026",
              category: "BIOMECHANICS",
              image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800",
              snippet: "Exploring how heavy loading phase changes central nervous system recruitment for permanent strength gains."
            },
            {
              title: "Metabolic Conditioning Protocols",
              date: "APR 15 / 2026",
              category: "CARDIO_TECH",
              image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
              snippet: "Advanced interval strategies designed to preserve lean tissue while maximizing fat oxidation under stress."
            },
            {
              title: "Hypertrophy Through Compression",
              date: "APR 12 / 2026",
              category: "RECOVERY",
              image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
              snippet: "Understanding Blood Flow Restriction (BFR) and its role in accelerating localized hypertrophy in elite athletes."
            }
          ].map((post, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ backgroundColor: "rgba(255,255,255,0.02)" }}
              className="flex flex-col p-10 group cursor-pointer transition-colors relative"
            >
              <div className="flex justify-between items-start mb-12">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black tracking-[0.4em] text-primary uppercase mb-2">LOG_{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.2em]">{post.date}</span>
                </div>
                <div className="p-2 border border-white/10 bg-black group-hover:bg-primary group-hover:text-black transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              <div className="relative aspect-video mb-8 overflow-hidden bg-black grayscale group-hover:grayscale-0 transition-all duration-700">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 border border-white/5" />
              </div>

              <div className="mb-6">
                <Badge variant="outline" className="rounded-none border-primary/20 text-primary text-[8px] font-black tracking-widest px-2 group-hover:bg-primary/10 transition-colors uppercase">
                  {post.category}
                </Badge>
              </div>

              <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              
              <p className="text-[11px] font-bold uppercase tracking-widest opacity-40 leading-relaxed group-hover:opacity-60 transition-opacity">
                {post.snippet}
              </p>

              <div className="mt-8 flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-primary border-b border-primary w-fit pb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                ACCESS FULL DATA <BookOpen className="w-3 h-3" />
              </div>

              {/* Technical scanline effect */}
              <div className="absolute inset-x-0 bottom-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact" className="mt-24 border-t border-white/10 pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 max-w-7xl mx-auto px-6">
          
          {/* Column 01: Identity & Location */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-8">
              <Dumbbell className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-black uppercase italic tracking-tighter shrink-0 leading-none">THE IRON<br />ARCHIVE</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <span className="block text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-2">Primary_HQ</span>
                <p className="text-sm font-bold uppercase tracking-widest opacity-60 leading-relaxed max-w-[240px]">
                  742 PERFORMANCE BLVD,<br />
                  SUITE 101, NEW YORK,<br />
                  NY 10013, USA
                </p>
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-bold opacity-30 uppercase tracking-[0.3em]">Coordinates</span>
                <span className="text-[11px] font-black uppercase italic tracking-tighter">40.7128° N, 74.0060° W</span>
              </div>
            </div>
          </div>

          {/* Column 02: Strategic Map */}
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Tactical_Map</span>
            <div className="w-full aspect-video md:aspect-square bg-zinc-900 border border-white/5 relative overflow-hidden group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d330c1e3%3A0xc6cb251030d30de7!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1689254321654!5m2!1sen!2sus" 
                className="absolute inset-0 w-full h-full grayscale invert opacity-50 contrast-125 group-hover:opacity-80 transition-opacity"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-black/40" />
              <div className="absolute top-4 right-4 bg-primary text-black text-[9px] font-black px-2 py-0.5 uppercase tracking-tighter">Live Tracker</div>
            </div>
          </div>

          {/* Column 03: Comms & Protocol */}
          <div className="flex flex-col md:items-end md:text-right">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-8">Access_Protocols</span>
            
            <div className="space-y-10">
              <div className="flex flex-col md:items-end">
                <span className="text-[9px] text-white/30 uppercase tracking-[0.3em] font-bold mb-3">Direct Comms</span>
                <a href="tel:+1234567890" className="text-2xl font-black italic tracking-tighter hover:text-primary transition-colors flex items-center md:flex-row-reverse gap-4">
                   <Phone className="w-5 h-5 text-primary" /> +1 (212) ARCHIVE
                </a>
                <a href="mailto:ops@ironarchive.com" className="text-sm font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity mt-2">
                  ops@ironarchive.com
                </a>
              </div>

              <div className="flex flex-col md:items-end">
                <span className="text-[9px] text-white/30 uppercase tracking-[0.3em] font-bold mb-4">Signal Channels</span>
                <div className="flex gap-4">
                  <a href="#" className="p-3 border border-white/10 hover:border-primary hover:bg-primary hover:text-black transition-all">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 border border-white/10 hover:border-primary hover:bg-primary hover:text-black transition-all">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 border border-white/10 hover:border-primary hover:bg-primary hover:text-black transition-all">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-12 md:pt-24 opacity-20 hover:opacity-40 transition-opacity">
              <span className="text-[9px] italic block mb-1 uppercase tracking-widest">"The Iron Archive doesn't lie."</span>
              <span className="text-[9px] font-black uppercase italic tracking-tighter">MMXXIV — PERFORMANCE ARCHIVE DEPT.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-background border border-white/10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black hover:bg-primary hover:text-black transition-colors border border-white/5"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="aspect-square md:aspect-auto overflow-hidden bg-black">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover grayscale opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-12 flex flex-col justify-center">
                <span className="text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">Product_Analysis</span>
                <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">{selectedProduct.name}</h2>
                <div className="text-2xl font-black italic text-primary mb-8">{selectedProduct.price}</div>
                
                <p className="text-sm font-bold uppercase tracking-widest opacity-40 leading-relaxed mb-10">
                  {selectedProduct.desc}
                </p>

                <div className="space-y-4 mb-12">
                  {selectedProduct.stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_rgba(255,0,0,0.5)]" />
                      <span className="text-[11px] font-black uppercase tracking-widest">{stat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-4">
                  <a 
                    href="tel:+1234567890" 
                    className="w-full bg-primary text-black h-16 flex items-center justify-center gap-3 font-black uppercase italic tracking-[0.2em] hover:bg-white transition-all shadow-[0_10px_30px_rgba(255,0,0,0.2)]"
                  >
                    <Phone className="w-5 h-5" /> Call for Order
                  </a>
                  <span className="text-[9px] text-center uppercase tracking-widest opacity-30 font-bold italic">
                    Secure Delivery Provided By Iron Logistics
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
