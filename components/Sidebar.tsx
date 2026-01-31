import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  onAdminClick: () => void;
  onFeedbackClick: () => void;
  isLocked: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isCollapsed, 
  setIsCollapsed, 
  onAdminClick, 
  onFeedbackClick,
  isLocked 
}) => {
  const menuItems = [
    { id: 'home', icon: 'fa-vihara', label: 'Sanctuary' },
    { id: 'quran', icon: 'fa-book-open-reader', label: 'Holy Quran' },
    { id: 'bookmarks', icon: 'fa-bookmark', label: 'Bookmarks' },
    { id: 'playlists', icon: 'fa-list-ul', label: 'Playlists' },
    { id: 'toolkit', icon: 'fa-toolbox', label: 'Salat' },
    { id: 'duas', icon: 'fa-hands-holding', label: 'Duas' },
    { id: 'ziyarat', icon: 'fa-kaaba', label: 'Ziyarat' },
    { id: 'amals', icon: 'fa-gem', label: 'Amaal' },
    { id: 'ask', icon: 'fa-wand-sparkles', label: 'AI' },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#022c22] border-t border-white/5 z-[100] flex justify-around items-center px-1 py-3 overflow-x-auto scrollbar-hide">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 transition-all min-w-[50px] ${
              activeTab === item.id ? 'text-[#d4af37]' : 'text-white/30'
            }`}
          >
            <i className={`fas ${item.icon} text-xs`}></i>
            <span className="text-[6px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
        <button
          onClick={onFeedbackClick}
          className="flex flex-col items-center gap-1 transition-all min-w-[50px] text-white/30"
        >
          <i className="fas fa-comment-dots text-xs"></i>
          <span className="text-[6px] font-black uppercase tracking-tighter">Review</span>
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className={`hidden md:flex ${isCollapsed ? 'w-16' : 'w-64'} bg-[#022c22] text-white min-h-screen flex-col border-r border-white/5 z-50 transition-all duration-300 relative`}>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-20 w-6 h-6 bg-[#d4af37] text-[#022c22] rounded-full flex items-center justify-center text-[10px] shadow-xl z-[60]"
        >
          <i className={`fas ${isCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
        </button>

        <div className={`p-6 border-b border-white/5 flex flex-col ${isCollapsed ? 'items-center' : 'items-start'} gap-3`}>
          <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#aa771c] rounded-lg flex items-center justify-center shadow-lg">
            <i className="fas fa-star-and-crescent text-lg text-[#022c22]"></i>
          </div>
          {!isCollapsed && (
            <div className="animate-in fade-in slide-in-from-left-2">
               <h1 className="font-black text-[9px] uppercase tracking-widest luxury-text">Syed Muhammad Tahir</h1>
               <span className="block text-[7px] text-white/30 mt-1 font-bold uppercase tracking-tighter italic">Ibne Syed Muhammad Mehdi</span>
            </div>
          )}
        </div>
        
        <nav className="flex-1 mt-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all group relative ${
                activeTab === item.id ? 'bg-white/5 border border-white/10' : 'hover:bg-white/5'
              }`}
            >
              <i className={`fas ${item.icon} w-5 text-center text-sm ${activeTab === item.id ? 'text-[#d4af37]' : 'text-white/30 group-hover:text-white'}`}></i>
              {!isCollapsed && (
                <span className={`ml-3 text-[8px] font-black tracking-widest uppercase transition-colors ${activeTab === item.id ? 'text-white' : 'text-white/30 group-hover:text-white'}`}>
                  {item.label}
                </span>
              )}
              {activeTab === item.id && (
                <div className="absolute right-3 w-1 h-1 rounded-full bg-[#d4af37]"></div>
              )}
            </button>
          ))}
          
          <div className="pt-6 mt-6 border-t border-white/5">
            <button
              onClick={onFeedbackClick}
              className="w-full flex items-center p-3 rounded-xl transition-all group hover:bg-white/5"
            >
              <i className="fas fa-comment-dots w-5 text-center text-sm text-[#d4af37]/60 group-hover:text-[#d4af37]"></i>
              {!isCollapsed && (
                <span className="ml-3 text-[8px] font-black tracking-widest uppercase text-white/60 group-hover:text-white">
                  Send Feedback
                </span>
              )}
            </button>
            <button
              onClick={onAdminClick}
              className={`w-full flex items-center p-3 rounded-xl transition-all group hover:bg-white/5 ${isLocked ? 'opacity-40' : 'opacity-100'}`}
            >
              <i className={`fas ${isLocked ? 'fa-lock' : 'fa-unlock-alt'} w-5 text-center text-sm text-[#d4af37]`}></i>
              {!isCollapsed && (
                <span className="ml-3 text-[8px] font-black tracking-widest uppercase text-white/60 group-hover:text-white">
                  Guardian Portal
                </span>
              )}
            </button>
          </div>
        </nav>

        <div className="p-6 border-t border-white/5">
          {!isCollapsed ? (
            <div className="bg-white/5 p-3 rounded-xl text-center">
               <p className="text-[7px] font-black uppercase text-[#d4af37]">Legacy Hub</p>
               <p className="text-[6px] text-white/20 font-bold uppercase tracking-tighter mt-1 italic">V1.3 Ultra Fast</p>
            </div>
          ) : (
            <div className="text-center text-[#d4af37] opacity-20"><i className="fas fa-shield-halved text-xs"></i></div>
          )}
        </div>
      </div>
    </>
  );
};

export default Sidebar;