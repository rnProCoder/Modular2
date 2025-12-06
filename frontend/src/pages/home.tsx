import { ChatInterface } from "@/components/chat/ChatInterface";
import backgroundImage from '@assets/generated_images/subtle_fintech_background_texture.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center relative overflow-hidden font-sans">
      
      {/* Background Asset */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Subtle Gradient Overlays */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full z-0" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/5 blur-[120px] rounded-full z-0" />

      {/* Main Container */}
      <div className="w-full h-screen md:h-[90vh] md:max-w-5xl md:rounded-3xl shadow-2xl overflow-hidden flex z-10 bg-white border border-white/40 backdrop-blur-xl relative">
        
        {/* Sidebar (Desktop Only) */}
        <div className="hidden md:flex w-64 bg-sidebar text-sidebar-foreground flex-col border-r border-sidebar-border/50">
          <div className="p-6 border-b border-sidebar-border/50">
            <h1 className="text-xl font-display font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              OneCard
            </h1>
            <p className="text-xs text-sidebar-foreground/60 mt-1">Product Builder Intern</p>
          </div>
          
          <div className="flex-1 p-4 space-y-6">
            <div>
              <h3 className="text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-wider mb-3 px-2">History</h3>
              <div className="space-y-1">
                {['Bill Query - Dec 05', 'Card Block Request', 'EMI Conversion'].map((item, i) => (
                  <button key={i} className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-white/5 text-sidebar-foreground/80 transition-colors truncate">
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-wider mb-3 px-2">Quick Actions</h3>
              <div className="space-y-1">
                 <button className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-white/5 text-sidebar-foreground/80 transition-colors flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Pay Bill
                 </button>
                 <button className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-white/5 text-sidebar-foreground/80 transition-colors flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span> Block Card
                 </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-sidebar-border/50">
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                 JD
               </div>
               <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium truncate">John Doe</p>
                 <p className="text-xs text-sidebar-foreground/50 truncate">Premium Member</p>
               </div>
             </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col h-full bg-white/50 relative">
          <ChatInterface />
        </div>

      </div>
    </div>
  );
}
