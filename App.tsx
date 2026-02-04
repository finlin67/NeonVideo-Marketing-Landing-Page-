import React from 'react';
import CampaignTile from './components/CampaignTile';
import { 
  PlayCircle, 
  Eye, 
  Clock, 
  Share2, 
  Users, 
  BarChart3, 
  Sparkles, 
  UsersRound 
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal text-[#e5e5e5] font-display antialiased selection:bg-primary/30 selection:text-white">
      {/* Ambient Background Light */}
      <div className="fixed inset-0 ambient-light pointer-events-none z-0"></div>

      <main className="relative z-10">
        <header className="pt-24 pb-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            
            {/* Hero Text Content */}
            <div className="flex-1 text-left">
              <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight mb-8">
                Skyrocket Your <span className="text-gradient-gold">Video Marketing</span>
              </h1>
              <p className="text-[#a3a3a3] text-xl font-normal leading-relaxed max-w-xl mb-10">
                Automate distribution and watch your metrics soar across every platform with neon-powered analytics.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-primary text-charcoal text-lg font-bold transition-all hover:bg-accent-gold hover:scale-105 shadow-lg shadow-primary/20">
                  Start for Free
                </button>
                <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-transparent text-white text-lg font-bold border golden-border hover:bg-white/5 transition-all">
                  Watch Demo
                </button>
              </div>
            </div>

            {/* Hero Component */}
            <div className="w-full md:w-[600px] aspect-square flex items-center justify-center p-4">
              <CampaignTile />
            </div>

          </div>
        </header>

        {/* Stats Grid */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-y border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-deep-base/30 golden-border">
              <Eye className="text-primary mb-4 w-8 h-8" />
              <p className="text-white text-4xl font-black mb-1">+285%</p>
              <p className="text-[#a3a3a3] text-sm uppercase tracking-widest font-bold">Total Views</p>
            </div>
            <div className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-deep-base/30 golden-border">
              <Clock className="text-primary mb-4 w-8 h-8" />
              <p className="text-white text-4xl font-black mb-1">4.2x</p>
              <p className="text-[#a3a3a3] text-sm uppercase tracking-widest font-bold">Watch Time</p>
            </div>
            <div className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-deep-base/30 golden-border">
              <Share2 className="text-primary mb-4 w-8 h-8" />
              <p className="text-white text-4xl font-black mb-1">12+</p>
              <p className="text-[#a3a3a3] text-sm uppercase tracking-widest font-bold">Platforms</p>
            </div>
            <div className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-deep-base/30 golden-border">
              <Users className="text-primary mb-4 w-8 h-8" />
              <p className="text-white text-4xl font-black mb-1">5k+</p>
              <p className="text-[#a3a3a3] text-sm uppercase tracking-widest font-bold">Creators</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-4xl mx-auto px-6 py-32 space-y-40">
          
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-ochre/5 golden-border flex items-center justify-center mb-10 warm-glow">
              <BarChart3 className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-white text-4xl font-bold mb-6">Real-time Insights</h3>
            <p className="text-[#a3a3a3] text-xl leading-relaxed">
              Monitor performance metrics as they happen across all platforms. Get deep-dive analytics delivered to your dashboard instantly.
            </p>
            <div className="mt-16 w-px h-24 bg-gradient-to-b from-primary/30 to-transparent"></div>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-ochre/5 golden-border flex items-center justify-center mb-10 warm-glow">
              <Sparkles className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-white text-4xl font-bold mb-6">AI Distribution</h3>
            <p className="text-[#a3a3a3] text-xl leading-relaxed">
              Automatically format and schedule content for peak engagement. Our engine learns the best times for each individual audience segment.
            </p>
            <div className="mt-16 w-px h-24 bg-gradient-to-b from-primary/30 to-transparent"></div>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-ochre/5 golden-border flex items-center justify-center mb-10 warm-glow">
              <UsersRound className="text-primary w-12 h-12" />
            </div>
            <h3 className="text-white text-4xl font-bold mb-6">Creator Growth</h3>
            <p className="text-[#a3a3a3] text-xl leading-relaxed">
              Join a community of 5,000+ creators scaling their reach. Network with peers and access exclusive growth workshops.
            </p>
          </div>

        </section>

        {/* Call to Action */}
        <section className="w-full bg-deep-base/50 border-y golden-border py-32 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full"></div>
          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
              Ready to transform your content strategy?
            </h2>
            <p className="text-[#a3a3a3] text-xl mb-12 max-w-2xl mx-auto">
              Experience the power of neon-powered analytics and automated distribution today. Join the elite creators.
            </p>
            <button className="group relative inline-flex items-center justify-center px-12 py-6 font-bold text-charcoal bg-primary rounded-full overflow-hidden transition-all hover:scale-105 shadow-2xl shadow-primary/20">
              <span className="relative z-10 text-xl">Get Started Now</span>
              <div className="absolute inset-0 bg-accent-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 text-center bg-charcoal">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <PlayCircle className="text-primary w-6 h-6" />
              <span className="text-white font-bold tracking-tighter text-xl uppercase">NeonVideo</span>
            </div>
            <p className="text-[#555] text-sm">© 2024 NeonVideo SaaS. All rights reserved.</p>
            <div className="flex gap-8 text-[#555] text-xs font-bold uppercase tracking-[0.2em]">
              <a className="hover:text-primary transition-colors" href="#">Twitter</a>
              <a className="hover:text-primary transition-colors" href="#">LinkedIn</a>
              <a className="hover:text-primary transition-colors" href="#">YouTube</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}