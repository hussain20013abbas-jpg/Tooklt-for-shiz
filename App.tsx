
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import AdminPortal from './components/AdminPortal';
import AudioController from './components/AudioController';
import { 
  POPULAR_DUAS, 
  SPECIAL_AMALS, 
  ZIYARATS, 
  WEEKLY_AMAAL, 
  TASBIH_PRESETS, 
  ALL_MONTHS_AMAAL,
  MASAIL,
  SCHOLARS,
  DIVINE_PEARLS,
  RECITERS,
  DayAmaal
} from './constants';
import { Surah, Ayah, Dua, MonthInfo, MasailCategory, Scholar, Amal, SavedAyah, Playlist, PlaylistItem, Reminder, Reciter } from './types';
import { getIslamicGuidance, getAyahTafsir } from './services/geminiService';

interface SawabEntry {
  id: string;
  timestamp: string;
  intention: string;
}

interface SearchResult {
  id: string;
  title: string;
  type: 'quran' | 'dua' | 'ziyarat' | 'hadith' | 'event' | 'amal';
  subtitle: string;
  original: any;
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [selectedDua, setSelectedDua] = useState<Dua | null>(null);
  const [selectedAmal, setSelectedAmal] = useState<Amal | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  
  // --- TAFSIR STATE ---
  const [selectedTafsirAyah, setSelectedTafsirAyah] = useState<Ayah | null>(null);
  const [tafsirContent, setTafsirContent] = useState('');
  const [isTafsirLoading, setIsTafsirLoading] = useState(false);

  // --- BOOKMARKS STATE ---
  const [savedAyahs, setSavedAyahs] = useState<SavedAyah[]>(() => {
    const saved = localStorage.getItem('smt_saved_ayahs');
    return saved ? JSON.parse(saved) : [];
  });
  const [ayahToBookmark, setAyahToBookmark] = useState<Ayah | null>(null);
  const [bookmarkNote, setBookmarkNote] = useState('');

  // --- SHARING STATE ---
  const [ayahToConfirmShare, setAyahToConfirmShare] = useState<{ ayah: Ayah | SavedAyah, surahName?: string } | null>(null);
  const [temporaryShareNote, setTemporaryShareNote] = useState('');

  // --- DOWNLOAD MENU STATE ---
  const [showDownloadDialog, setShowDownloadDialog] = useState(false);
  const [downloadReciter, setDownloadReciter] = useState<Reciter>(RECITERS[0]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  // --- FEEDBACK STATE ---
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // --- PLAYBACK CONFIG STATE ---
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState(() => {
    return localStorage.getItem('smt_autoplay_enabled') !== 'false';
  });

  // --- RECITERS STATE ---
  const [defaultReciter, setDefaultReciter] = useState<Reciter>(() => {
    const saved = localStorage.getItem('smt_default_reciter');
    if (saved) {
      const parsed = JSON.parse(saved);
      return RECITERS.find(r => r.id === parsed.id) || RECITERS[0];
    }
    return RECITERS[0];
  });

  const [surahReciterOverrides, setSurahReciterOverrides] = useState<Record<number, string>>(() => {
    const saved = localStorage.getItem('smt_surah_reciter_overrides');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('smt_autoplay_enabled', isAutoPlayEnabled.toString());
  }, [isAutoPlayEnabled]);

  const currentReciter = useMemo(() => {
    if (!selectedSurah) return defaultReciter;
    const overrideId = surahReciterOverrides[selectedSurah.number];
    return (RECITERS.find(r => r.id === overrideId) || defaultReciter);
  }, [selectedSurah, surahReciterOverrides, defaultReciter]);

  const [showReciterSelector, setShowReciterSelector] = useState(false);
  const [reciterSelectorMode, setReciterSelectorMode] = useState<'global' | 'surah'>('global');

  // --- PLAYLISTS STATE ---
  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    const saved = localStorage.getItem('smt_playlists');
    return saved ? JSON.parse(saved) : [];
  });
  const [itemToAddtoPlaylist, setItemToAddtoPlaylist] = useState<{type: 'dua'|'ziyarat', item: Dua} | null>(null);

  // --- REMINDERS STATE ---
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('smt_reminders');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeReminderAlert, setActiveReminderAlert] = useState<Reminder | null>(null);

  // --- AI STATE ---
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiSources, setAiSources] = useState<any[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  // --- SECURITY STATE ---
  const [isAdminPortalOpen, setIsAdminPortalOpen] = useState(false);
  const [isGuardianUnlocked, setIsGuardianUnlocked] = useState(() => {
    return sessionStorage.getItem('guardian_unlocked') === 'true';
  });

  const handleUnlock = (pin: string) => {
    setIsGuardianUnlocked(true);
    sessionStorage.setItem('guardian_unlocked', 'true');
  };

  const handleLock = () => {
    setIsGuardianUnlocked(false);
    sessionStorage.removeItem('guardian_unlocked');
    setIsAdminPortalOpen(false);
  };

  const getValidShareUrl = () => {
    try {
      const url = window.location.href;
      return (url.startsWith('http://') || url.startsWith('https://')) ? url : '';
    } catch {
      return '';
    }
  };

  const shareApp = async () => {
    const url = getValidShareUrl();
    const shareData: any = {
      title: 'Syed Muhammad Tahir Shia Toolkit',
      text: 'Explore the legacy of Syed Muhammad Tahir ibne Syed Muhammad Mehdi - A comprehensive Shia spiritual companion.',
    };
    if (url) shareData.url = url;

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(url || window.location.href);
        alert('Direct link copied to clipboard!');
      }
    } catch (err) {
      console.log('Error sharing app:', err);
    }
  };

  const handleShareAyah = (ayah: Ayah | SavedAyah, surahName?: string) => {
    setAyahToConfirmShare({ ayah, surahName });
    setTemporaryShareNote('');
  };

  const executeShareAyah = async () => {
    if (!ayahToConfirmShare) return;
    const { ayah, surahName } = ayahToConfirmShare;
    const isSaved = 'timestamp' in ayah;
    const finalSurahName = surahName || (isSaved ? (ayah as SavedAyah).surahName : selectedSurah?.englishName);
    const ayahNum = isSaved ? (ayah as SavedAyah).ayahNumber : (ayah as Ayah).numberInSurah;
    const arabic = isSaved ? (ayah as SavedAyah).ayahText : (ayah as Ayah).text;
    const translation = isSaved ? (ayah as SavedAyah).translation : (ayah as Ayah).translation;
    const noteFromBookmark = isSaved ? (ayah as SavedAyah).note : '';
    const finalNote = temporaryShareNote || noteFromBookmark;

    const shareText = `📖 Surah ${finalSurahName}, Ayah ${ayahNum}\n\n"${arabic}"\n\nTranslation: ${translation}${finalNote ? `\n\nReflection: ${finalNote}` : ''}\n\nShared via Syed Muhammad Tahir Hub`;

    const url = getValidShareUrl();
    const shareData: any = { title: `Ayah from Surah ${finalSurahName}`, text: shareText };
    if (url) shareData.url = url;

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        await navigator.clipboard.writeText(shareText + (url ? `\n\nLink: ${url}` : ''));
        alert('Copied to clipboard.');
      }
    } else {
      await navigator.clipboard.writeText(shareText + (url ? `\n\nLink: ${url}` : ''));
      alert('Copied to clipboard!');
    }
    setAyahToConfirmShare(null);
  };

  const handleFeedbackSubmit = () => {
    if (!feedbackText.trim()) return;
    const existingFeedback = JSON.parse(localStorage.getItem('smt_feedback') || '[]');
    const newFeedback = { text: feedbackText, timestamp: Date.now() };
    localStorage.setItem('smt_feedback', JSON.stringify([...existingFeedback, newFeedback]));
    setFeedbackText('');
    setFeedbackSuccess(true);
    setTimeout(() => {
      setFeedbackSuccess(false);
      setShowFeedbackModal(false);
    }, 2000);
  };

  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(false);
  const [universalSearchQuery, setUniversalSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState<'all' | 'quran' | 'dua' | 'ziyarat' | 'hadith' | 'event' | 'amal'>('all');
  
  const [hijriDate, setHijriDate] = useState('Divine Sync...');
  const [hijriMonth, setHijriMonth] = useState<string | null>(null);
  const [gregorianDate, setGregorianDate] = useState('');
  const [currentTime, setCurrentTime] = useState('');
  const [prayerTimes, setPrayerTimes] = useState<any>(null);
  const [deviceHeading, setDeviceHeading] = useState<number>(0);
  const [qiblaHeading, setQiblaHeading] = useState<number | null>(null);

  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [activeDuaAudio, setActiveDuaAudio] = useState<Dua | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioVolume, setAudioVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isFullControllerOpen, setIsFullControllerOpen] = useState(false);
  const [sleepTimer, setSleepTimer] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [fatihaCount, setFatihaCount] = useState(() => Number(localStorage.getItem('fatihaCount')) || 0);
  const [namazStats, setNamazStats] = useState(() => {
    const saved = localStorage.getItem('namazStats');
    return saved ? JSON.parse(saved) : { Fajr: false, Dhuhr: false, Asr: false, Maghrib: false, Isha: false };
  });

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current.load();
      audioRef.current = null;
    }
    setPlayingAyah(null);
    setActiveDuaAudio(null);
    setAudioProgress(0);
    setAudioDuration(0);
    setIsAudioLoading(false);
  }, []);

  const playAudio = async (url: string, ayahId: number | null = null, dua: Dua | null = null) => {
    stopAudio();
    setIsAudioLoading(true);
    const audio = new Audio(url);
    audio.playbackRate = playbackSpeed;
    audio.volume = isMuted ? 0 : audioVolume;
    audioRef.current = audio;
    
    if (ayahId !== null) setPlayingAyah(ayahId);
    else if (dua !== null) setActiveDuaAudio(dua);
    
    try {
      audio.oncanplay = () => {
        setIsAudioLoading(false);
        setAudioDuration(audio.duration);
      };
      await audio.play();
      audio.ontimeupdate = () => setAudioProgress(audio.currentTime);
      audio.onended = () => {
        if (isLooping) {
          audio.currentTime = 0;
          audio.play();
          return;
        }
        if (ayahId !== null && isAutoPlayEnabled) {
          const currentIndex = ayahs.findIndex(a => a.number === ayahId);
          if (currentIndex !== -1 && currentIndex < ayahs.length - 1) {
            const nextAyah = ayahs[currentIndex + 1];
            if (nextAyah.audio) playAudio(nextAyah.audio, nextAyah.number);
            return;
          }
        }
        stopAudio();
      };
    } catch (err) {
      stopAudio();
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) audioRef.current.play();
      else audioRef.current.pause();
    }
  };

  const toggleDuaAudio = (dua: Dua) => {
    if (activeDuaAudio?.id === dua.id) {
      togglePlayback();
    } else if (dua.audio) {
      playAudio(dua.audio, null, dua);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setAudioProgress(time);
    }
  };

  const downloadSurahByReciter = async (surah: Surah, reciter: Reciter) => {
    const surahNum = surah.number.toString().padStart(3, '0');
    const url = `https://download.quranicaudio.com/quran/${reciter.slug}/${surahNum}.mp3`;
    setIsDownloading(true);
    setDownloadProgress(0);
    try {
      const response = await fetch(url);
      const reader = response.body?.getReader();
      const contentLength = response.headers.get('content-length');
      const total = contentLength ? parseInt(contentLength, 10) : 0;
      let loaded = 0;
      const chunks = [];
      while (true) {
        const { done, value } = await reader!.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        if (total) setDownloadProgress(Math.round((loaded / total) * 100));
      }
      const blob = new Blob(chunks, { type: 'audio/mpeg' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `${surah.englishName}_${reciter.name}.mp3`;
      link.click();
      setShowDownloadDialog(false);
    } catch (e) {
      alert("Direct link opening...");
      window.open(url);
    } finally {
      setIsDownloading(false);
    }
  };

  // Adding useEffect to fetch initial list of surahs
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await fetch('https://api.alquran.cloud/v1/surah');
        const data = await res.json();
        setSurahs(data.data);
      } catch (e) {
        setFetchError("Failed to fetch surah list.");
      }
    };
    fetchSurahs();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setGregorianDate(now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' }));
    }, 1000);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;
        // Qibla calculation
        const kabaLat = 21.4225 * (Math.PI / 180);
        const kabaLon = 39.8262 * (Math.PI / 180);
        const myLat = latitude * (Math.PI / 180);
        const myLon = longitude * (Math.PI / 180);
        const y = Math.sin(kabaLon - myLon);
        const x = Math.cos(myLat) * Math.tan(kabaLat) - Math.sin(myLat) * Math.cos(kabaLon - myLon);
        setQiblaHeading((Math.atan2(y, x) * (180 / Math.PI) + 360) % 360);
        
        const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=1`);
        const data = await res.json();
        setPrayerTimes(data.data.timings);
        setHijriDate(`${data.data.date.hijri.day} ${data.data.date.hijri.month.en} ${data.data.date.hijri.year}`);
        setHijriMonth(data.data.date.hijri.month.en);
      });
    }

    const handleOrientation = (e: any) => setDeviceHeading(e.webkitCompassHeading || e.alpha || 0);
    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => { clearInterval(timer); window.removeEventListener('deviceorientation', handleOrientation); };
  }, []);

  const handleSurah = async (s: Surah) => {
    setSelectedSurah(s);
    setLoading(true);
    setAyahs([]);
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${s.number}/${currentReciter.id}`);
      const data = await res.json();
      const resUrdu = await fetch(`https://api.alquran.cloud/v1/surah/${s.number}/ur.jalandhry`);
      const dataUrdu = await resUrdu.json();
      setAyahs(data.data.ayahs.map((a: any, i: number) => ({ ...a, translation: dataUrdu.data.ayahs[i].text })));
    } catch (e) { setFetchError("Failed to load Surah."); } finally { setLoading(false); }
  };

  const allSearchResults = useMemo(() => {
    if (universalSearchQuery.length < 2) return [];
    const q = universalSearchQuery.toLowerCase();
    const results: SearchResult[] = [];
    surahs.filter(s => s.englishName.toLowerCase().includes(q)).forEach(s => results.push({ id: `s-${s.number}`, title: s.englishName, type: 'quran', subtitle: s.name, original: s }));
    [...POPULAR_DUAS, ...ZIYARATS].filter(d => d.title.toLowerCase().includes(q)).forEach(d => results.push({ id: `d-${d.id}`, title: d.title, type: 'dua', subtitle: d.category, original: d }));
    return results;
  }, [universalSearchQuery, surahs]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedSurah(null);
    setSelectedDua(null);
    setSelectedAmal(null);
    setUniversalSearchQuery('');
  };

  const toggleNamaz = (p: string) => {
    const updated = { ...namazStats, [p]: !namazStats[p] };
    setNamazStats(updated);
    localStorage.setItem('namazStats', JSON.stringify(updated));
  };

  // --- AI HANDLERS ---
  const handleAiAsk = async () => {
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    setAiResponse('');
    setAiSources([]);
    try {
      const result = await getIslamicGuidance(aiQuery);
      setAiResponse(result.text || "No response received from the celestial link.");
      setAiSources(result.sources || []);
    } catch (error: any) {
      console.error("AI Guidance Error:", error);
      setAiResponse(error.message || "The Celestial Link is currently under maintenance.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen overflow-hidden bg-[#011a14] text-white selection:bg-[#d4af37] selection:text-[#011a14]">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed} 
        onAdminClick={() => setIsAdminPortalOpen(true)}
        onFeedbackClick={() => setShowFeedbackModal(true)}
        isLocked={!isGuardianUnlocked}
      />

      {isAdminPortalOpen && <AdminPortal onClose={() => setIsAdminPortalOpen(false)} isUnlocked={isGuardianUnlocked} onUnlock={handleUnlock} onLock={handleLock} />}
      
      {showFeedbackModal && (
        <div className="fixed inset-0 z-[600] bg-[#011a14]/90 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="max-w-md w-full glass-card p-8 rounded-[2.5rem] border-[#d4af37]/30 relative overflow-hidden">
             <button onClick={() => setShowFeedbackModal(false)} className="absolute top-6 right-6 text-white/20"><i className="fas fa-times text-xl"></i></button>
             <h3 className="text-xl font-black luxury-text uppercase mb-6">Feedback</h3>
             {feedbackSuccess ? <div className="text-center py-10">Success! Jazakallah.</div> : (
               <div className="space-y-4">
                  <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="Your thoughts..." className="w-full bg-white/5 border border-white/10 p-4 rounded-xl min-h-[150px]" />
                  <button onClick={handleFeedbackSubmit} className="w-full bg-[#d4af37] text-[#011a14] py-4 rounded-xl font-black uppercase">Submit</button>
               </div>
             )}
          </div>
        </div>
      )}

      {isFullControllerOpen && <AudioController isOpen={isFullControllerOpen} onClose={() => setIsFullControllerOpen(false)} activeDua={activeDuaAudio} playingAyah={playingAyah ? ayahs.find(a => a.number === playingAyah) : null} selectedSurah={selectedSurah} progress={audioProgress} duration={audioDuration} isPaused={audioRef.current?.paused ?? true} isLooping={isLooping} onToggleLoop={() => setIsLooping(!isLooping)} isAutoPlayEnabled={isAutoPlayEnabled} onToggleAutoPlay={() => setIsAutoPlayEnabled(!isAutoPlayEnabled)} onSeek={handleSeek} onTogglePlayback={togglePlayback} onSkipNext={() => {}} onSkipPrev={() => {}} volume={audioVolume} onVolumeChange={e => { setAudioVolume(parseFloat(e.target.value)); if(audioRef.current) audioRef.current.volume = parseFloat(e.target.value); }} speed={playbackSpeed} onSpeedChange={s => { setPlaybackSpeed(s); if(audioRef.current) audioRef.current.playbackRate = s; }} onDownload={() => {}} sleepTimer={sleepTimer} onSetSleepTimer={setSleepTimer} />}

      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative z-10 custom-scrollbar pb-36">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h2 className="text-xl font-black luxury-text uppercase tracking-tight">{activeTab}</h2>
              <p className="text-[8px] font-black text-[#d4af37] uppercase tracking-widest mt-1">{currentTime} • {hijriDate}</p>
           </div>
           <div className="relative w-full md:max-w-md">
              <input type="text" value={universalSearchQuery} onChange={e => setUniversalSearchQuery(e.target.value)} placeholder="Search Sanctity..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 font-black uppercase text-[10px] tracking-widest" />
              {allSearchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 z-[400] glass-card rounded-2xl p-2 max-h-96 overflow-y-auto">
                   {allSearchResults.map(res => (
                     <button key={res.id} onClick={() => { if(res.type === 'quran') handleSurah(res.original); else setSelectedDua(res.original); setUniversalSearchQuery(''); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-left">
                       <i className={`fas ${res.type === 'quran' ? 'fa-book' : 'fa-hands'} text-[#d4af37] text-xs`}></i>
                       <div><p className="text-[10px] font-black uppercase">{res.title}</p><p className="text-[8px] opacity-30 uppercase">{res.subtitle}</p></div>
                     </button>
                   ))}
                </div>
              )}
           </div>
        </header>

        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in duration-700">
             <section className="bg-gradient-to-br from-[#022c22] to-[#011a14] rounded-[2rem] p-10 md:p-20 text-center border border-white/5 relative overflow-hidden">
                <h1 className="text-3xl md:text-6xl font-black luxury-text uppercase mb-4">Syed Muhammad Tahir</h1>
                <p className="text-sm font-serif italic text-white/40 mb-10">Legacy of Syed Muhammad Mehdi - Shia Toolkit</p>
                <div className="flex justify-center gap-4">
                  <div className="glass-card px-8 py-4 rounded-2xl text-center">
                    <p className="text-[8px] font-black text-[#d4af37] uppercase mb-1">Gifted Fatiha</p>
                    <p className="text-4xl font-black">{fatihaCount}</p>
                  </div>
                  <button onClick={() => { setFatihaCount(prev => prev + 1); localStorage.setItem('fatihaCount', (fatihaCount+1).toString()); }} className="bg-[#d4af37] text-[#011a14] px-10 py-4 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all">Recite Fatiha</button>
                </div>
             </section>
          </div>
        )}

        {activeTab === 'quran' && (
          <div className="animate-in fade-in duration-500">
            {!selectedSurah ? (
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                 {surahs.map(s => (
                   <button key={s.number} onClick={() => handleSurah(s)} className="glass-card p-6 rounded-xl text-left hover:border-[#d4af37]/40 transition-all group">
                     <span className="text-[8px] font-black text-[#d4af37] mb-1 block">№ {s.number}</span>
                     <h5 className="text-[11px] font-black uppercase">{s.englishName}</h5>
                     <span className="quran-text text-lg text-white/20 group-hover:text-[#d4af37] block text-right mt-2">{s.name}</span>
                   </button>
                 ))}
               </div>
            ) : (
              <div className="max-w-4xl mx-auto space-y-8">
                 <button onClick={() => setSelectedSurah(null)} className="text-[#d4af37] text-[10px] font-black uppercase mb-4"><i className="fas fa-arrow-left"></i> Index</button>
                 <div className="glass-card p-8 rounded-[2rem] border-[#d4af37]/20 text-center mb-10">
                    <h2 className="text-3xl font-black luxury-text mb-2">{selectedSurah.englishName}</h2>
                    <p className="text-xl quran-text text-[#d4af37]">{selectedSurah.name}</p>
                    <div className="mt-4 flex justify-center gap-4">
                       <button onClick={() => setShowDownloadDialog(true)} className="px-6 py-2 border border-white/10 rounded-full text-[9px] uppercase font-black hover:border-[#d4af37]/30 transition-all"><i className="fas fa-download mr-2"></i> Download</button>
                       <button onClick={() => playAudio(`https://download.quranicaudio.com/quran/${currentReciter.slug}/${selectedSurah.number.toString().padStart(3,'0')}.mp3`)} className="px-6 py-2 bg-[#d4af37] text-[#011a14] rounded-full text-[9px] uppercase font-black hover:scale-105 transition-all"><i className="fas fa-play mr-2"></i> Play All</button>
                    </div>
                 </div>
                 {loading ? <div className="text-center py-20">Loading Recitation...</div> : ayahs.map(a => (
                   <div key={a.number} className={`glass-card p-10 rounded-[2.5rem] border-white/5 transition-all ${playingAyah === a.number ? 'border-[#d4af37]/40 bg-[#d4af37]/5' : ''}`}>
                      <div className="flex justify-between items-start gap-8 mb-6">
                         <span className="w-10 h-10 shrink-0 rounded-full border border-[#d4af37]/30 flex items-center justify-center text-[10px] font-black text-[#d4af37]">{a.numberInSurah}</span>
                         <p className="quran-text text-4xl text-right flex-1 leading-relaxed">{a.text}</p>
                      </div>
                      <p className="text-sm text-[#d4af37]/70 font-serif italic mb-4">{a.translation}</p>
                      <div className="flex justify-end gap-3">
                         <button onClick={() => handleShareAyah(a)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-[#d4af37] transition-all"><i className="fas fa-share-nodes"></i></button>
                         <button onClick={() => { if(playingAyah === a.number) togglePlayback(); else if(a.audio) playAudio(a.audio, a.number); }} className="px-6 py-2 rounded-full border border-white/10 text-[9px] font-black uppercase tracking-widest hover:border-[#d4af37]/50 transition-all flex items-center gap-2">
                           <i className={`fas ${playingAyah === a.number && !audioRef.current?.paused ? 'fa-pause' : 'fa-play'}`}></i> {playingAyah === a.number ? 'Playing' : 'Listen'}
                         </button>
                      </div>
                   </div>
                 ))}
              </div>
            )}
          </div>
        )}

        {(activeTab === 'duas' || activeTab === 'ziyarat') && (
          <div className="animate-in fade-in duration-500">
             {!selectedDua ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {(activeTab === 'duas' ? POPULAR_DUAS : ZIYARATS).map(d => (
                   <div key={d.id} className="relative group">
                     <button 
                       onClick={() => setSelectedDua(d)} 
                       className="w-full glass-card p-8 rounded-2xl border-white/5 text-left group hover:border-[#d4af37]/30 transition-all"
                     >
                        <div className="flex justify-between items-start mb-4">
                           <h4 className="text-xs font-black uppercase tracking-widest">{d.title}</h4>
                           <span className="text-[7px] font-black bg-[#d4af37]/10 text-[#d4af37] px-2 py-1 rounded uppercase">{d.category}</span>
                        </div>
                        <p className="text-[10px] text-white/30 line-clamp-2 italic mb-6">{d.benefits}</p>
                        <div className="flex justify-between items-center">
                           <span className="text-[9px] font-black uppercase opacity-20">Mafatih ul Jinan</span>
                           <i className="fas fa-chevron-right text-[#d4af37] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"></i>
                        </div>
                     </button>
                     {d.audio && (
                       <button 
                         onClick={(e) => { e.stopPropagation(); toggleDuaAudio(d); }}
                         className={`absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all z-20 ${activeDuaAudio?.id === d.id ? 'bg-[#d4af37] text-[#011a14]' : 'bg-white/5 text-white/20 hover:text-[#d4af37]'}`}
                       >
                         <i className={`fas ${activeDuaAudio?.id === d.id && !audioRef.current?.paused ? 'fa-pause' : 'fa-play'}`}></i>
                       </button>
                     )}
                   </div>
                 ))}
               </div>
             ) : (
               <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4">
                  <button onClick={() => setSelectedDua(null)} className="text-[#d4af37] text-[10px] font-black uppercase"><i className="fas fa-arrow-left"></i> Library</button>
                  <div className="glass-card p-12 rounded-[3rem] border-[#d4af37]/20 text-center">
                     <h2 className="text-4xl font-black luxury-text mb-4 uppercase">{selectedDua.title}</h2>
                     <p className="text-[10px] font-black text-[#d4af37] uppercase tracking-[0.5em] mb-8">{selectedDua.category} • Supplication</p>
                     <p className="quran-text text-5xl leading-[2.2] text-white mb-12">{selectedDua.arabic}</p>
                     <div className="space-y-6 text-left max-w-2xl mx-auto border-t border-white/5 pt-12">
                        <p className="text-[10px] font-black text-[#d4af37] uppercase tracking-widest">Divine Translation</p>
                        <p className="text-base text-white/70 leading-relaxed italic">{selectedDua.translation}</p>
                     </div>
                     <div className="mt-12">
                        <button onClick={() => toggleDuaAudio(selectedDua)} className="bg-[#d4af37] text-[#011a14] px-12 py-5 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_20px_40px_rgba(212,175,55,0.2)] flex items-center gap-3 mx-auto">
                           <i className={`fas ${activeDuaAudio?.id === selectedDua.id && !audioRef.current?.paused ? 'fa-pause' : 'fa-play'}`}></i> 
                           {activeDuaAudio?.id === selectedDua.id && !audioRef.current?.paused ? 'Pause Recitation' : 'Listen Recitation'}
                        </button>
                     </div>
                  </div>
               </div>
             )}
          </div>
        )}

        {activeTab === 'amals' && (
          <div className="animate-in fade-in duration-500 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                   <h3 className="text-lg font-black uppercase text-[#d4af37] tracking-widest">Sacred Deeds (Amaal)</h3>
                   <div className="grid grid-cols-1 gap-4">
                      {SPECIAL_AMALS.map(a => (
                        <button key={a.id} onClick={() => setSelectedAmal(a)} className="glass-card p-8 rounded-2xl border-white/5 text-left group flex justify-between items-center hover:border-[#d4af37]/30 transition-all">
                           <div>
                              <h4 className="text-sm font-black uppercase mb-1">{a.title}</h4>
                              <p className="text-[9px] text-white/30 italic">{a.description}</p>
                           </div>
                           <i className="fas fa-plus text-[#d4af37]/40 group-hover:text-[#d4af37] group-hover:rotate-90 transition-all"></i>
                        </button>
                      ))}
                   </div>
                </div>
                <div className="space-y-6">
                   <h3 className="text-lg font-black uppercase text-[#d4af37] tracking-widest">Monthly Cycle</h3>
                   <div className="glass-card p-6 rounded-2xl border-emerald-500/20 bg-emerald-500/5">
                      <p className="text-[10px] font-black text-emerald-400 uppercase mb-2">Current: {hijriMonth}</p>
                      <h4 className="text-2xl font-black luxury-text mb-4">{ALL_MONTHS_AMAAL.find(m => m.name === hijriMonth)?.name || "Celestial Time"}</h4>
                      <p className="text-[9px] text-white/50 leading-relaxed mb-6 italic">{ALL_MONTHS_AMAAL.find(m => m.name === hijriMonth)?.significance}</p>
                      <ul className="space-y-3">
                         {ALL_MONTHS_AMAAL.find(m => m.name === hijriMonth)?.recommendedAmals.map((rec, i) => (
                           <li key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase"><i className="fas fa-gem text-emerald-400 text-[8px]"></i> {rec}</li>
                         ))}
                      </ul>
                   </div>
                </div>
             </div>
             {selectedAmal && (
               <div className="fixed inset-0 z-[600] bg-[#011a14]/95 backdrop-blur-2xl flex items-center justify-center p-6 animate-in zoom-in duration-300">
                  <div className="max-w-2xl w-full glass-card p-12 rounded-[3rem] border-[#d4af37]/30 relative">
                     <button onClick={() => setSelectedAmal(null)} className="absolute top-8 right-8 text-white/20"><i className="fas fa-times text-2xl"></i></button>
                     <h3 className="text-3xl font-black luxury-text uppercase mb-2">{selectedAmal.title}</h3>
                     <p className="text-[10px] font-black text-[#d4af37] uppercase tracking-[0.4em] mb-10 border-b border-white/5 pb-6">{selectedAmal.description}</p>
                     <div className="space-y-8">
                        {selectedAmal.steps.map((step, i) => (
                           <div key={i} className="flex gap-6 group">
                              <span className="w-10 h-10 shrink-0 rounded-xl bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] font-black text-xs border border-[#d4af37]/20 group-hover:scale-110 transition-all">{i+1}</span>
                              <p className="text-sm text-white/80 leading-relaxed font-serif pt-1">{step}</p>
                           </div>
                        ))}
                        <div className="mt-10 p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/20">
                           <p className="text-[8px] font-black text-emerald-400 uppercase mb-1">Spiritual Reward</p>
                           <p className="text-[11px] font-bold text-white/70 italic">"{selectedAmal.reward}"</p>
                        </div>
                     </div>
                  </div>
               </div>
             )}
          </div>
        )}

        {activeTab === 'toolkit' && (
          <div className="animate-in fade-in duration-500 space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-8">
                   <h3 className="text-lg font-black uppercase text-[#d4af37] tracking-widest">Prayer Timings</h3>
                   <div className="glass-card rounded-[2.5rem] overflow-hidden border-white/5">
                      {prayerTimes ? Object.entries(prayerTimes).filter(([name]) => ['Fajr','Dhuhr','Asr','Maghrib','Isha'].includes(name)).map(([name, time]) => (
                        <div key={name} className={`flex items-center justify-between px-10 py-6 border-b border-white/5 last:border-0 group hover:bg-white/[0.02] transition-all`}>
                           <div className="flex items-center gap-5">
                              <button onClick={() => toggleNamaz(name)} className={`w-8 h-8 rounded-full border transition-all flex items-center justify-center ${namazStats[name] ? 'bg-emerald-500 border-emerald-500 text-[#011a14]' : 'border-white/10 text-white/10 hover:border-emerald-500/50'}`}>
                                 <i className={`fas ${namazStats[name] ? 'fa-check' : 'fa-circle'} text-[8px]`}></i>
                              </button>
                              <span className="text-sm font-black uppercase tracking-widest">{name}</span>
                           </div>
                           <span className="text-lg font-black text-[#d4af37] group-hover:scale-110 transition-all">{time as string}</span>
                        </div>
                      )) : <div className="p-10 text-center text-white/20 uppercase font-black text-[10px]">Syncing with local horizon...</div>}
                   </div>
                   <div className="glass-card p-8 rounded-3xl border-emerald-500/20 text-center">
                      <p className="text-[8px] font-black text-emerald-400 uppercase mb-2">Daily Progress</p>
                      <div className="flex justify-center gap-1">
                        {Object.values(namazStats).map((v, i) => (
                          <div key={i} className={`h-1.5 flex-1 rounded-full ${v ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-white/5'}`}></div>
                        ))}
                      </div>
                      <p className="text-[7px] text-white/20 mt-3 uppercase font-bold tracking-widest">Persistence across dimensions ensured</p>
                   </div>
                </div>

                <div className="space-y-8 flex flex-col">
                   <h3 className="text-lg font-black uppercase text-[#d4af37] tracking-widest">Qibla Navigation</h3>
                   <div className="glass-card flex-1 rounded-[3rem] p-12 flex flex-col items-center justify-center relative overflow-hidden border-white/5">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent"></div>
                      <div className="relative w-64 h-64 md:w-80 md:h-80 transition-transform duration-500 ease-out" style={{ transform: `rotate(${-deviceHeading}deg)` }}>
                         <div className="absolute inset-0 rounded-full border-[10px] border-white/5"></div>
                         <div className="absolute inset-4 rounded-full border border-[#d4af37]/10"></div>
                         {[0,90,180,270].map(deg => (
                           <div key={deg} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4 flex justify-between" style={{ transform: `rotate(${deg}deg)` }}>
                              <span className="text-[8px] font-black text-white/20 uppercase">{deg === 0 ? 'N' : deg === 90 ? 'E' : deg === 180 ? 'S' : 'W'}</span>
                              <span className="text-[8px] font-black text-white/20 uppercase opacity-0">.</span>
                           </div>
                         ))}
                         {qiblaHeading !== null && (
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1/2 bg-gradient-to-t from-transparent to-[#d4af37] rounded-full origin-bottom" style={{ transform: `rotate(${qiblaHeading}deg)` }}>
                              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#d4af37] drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">
                                 <i className="fas fa-kaaba text-2xl"></i>
                              </div>
                           </div>
                         )}
                      </div>
                      <div className="mt-12 text-center relative z-10">
                         <p className="text-[10px] font-black uppercase text-[#d4af37] tracking-[0.4em] mb-2">Kaaba Alignment</p>
                         <p className="text-3xl font-black luxury-text">{qiblaHeading ? Math.round(qiblaHeading) : '---'}°</p>
                         <p className="text-[7px] text-white/30 uppercase mt-4 max-w-[200px] leading-relaxed mx-auto font-bold tracking-widest">Orient your device towards the sacred center for precision alignment.</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'ask' && (
          <div className="animate-in fade-in duration-500 max-w-4xl mx-auto space-y-8">
             <div className="glass-card p-12 rounded-[3rem] border-[#d4af37]/20 text-center">
                <i className="fas fa-wand-sparkles text-4xl text-[#d4af37] mb-6 animate-pulse"></i>
                <h2 className="text-3xl font-black luxury-text uppercase mb-2">Divine Intelligence</h2>
                <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-10 italic">Seek wisdom from the Legacy of Syed Muhammad Tahir</p>
                <div className="relative group">
                   <textarea value={aiQuery} onChange={e => setAiQuery(e.target.value)} placeholder="Ask about Fiqh, Duas, or spiritual matters..." className="w-full bg-white/5 border border-white/10 p-8 rounded-[2rem] outline-none focus:border-[#d4af37]/40 transition-all font-serif text-lg min-h-[120px] text-center" />
                   <button onClick={handleAiAsk} disabled={aiLoading || !aiQuery.trim()} className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#d4af37] text-[#011a14] px-12 py-4 rounded-full font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl disabled:opacity-30 disabled:scale-100 flex items-center gap-3">
                      {aiLoading ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-paper-plane"></i>} Invoke Guidance
                   </button>
                </div>
             </div>
             {aiResponse && (
               <div className="glass-card p-12 rounded-[3rem] border-white/5 animate-in slide-in-from-bottom-6">
                  <div className="flex items-center gap-4 mb-8">
                     <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]"><i className="fas fa-scroll text-sm"></i></div>
                     <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d4af37]">Clerical Response</span>
                  </div>
                  <div className="prose prose-invert max-w-none prose-sm font-serif leading-relaxed text-white/80 space-y-6">
                     {aiResponse.split('\n').map((line, i) => line.trim() ? <p key={i}>{line}</p> : <br key={i}/>)}
                  </div>
                  {aiSources.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-white/5">
                       <p className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-4">Grounding Context</p>
                       <div className="flex flex-wrap gap-2">
                          {aiSources.map((src: any, i: number) => (
                            <a key={i} href={src.uri} target="_blank" className="px-4 py-2 bg-white/5 rounded-lg text-[9px] font-bold text-white/40 hover:text-[#d4af37] hover:bg-[#d4af37]/5 transition-all flex items-center gap-2"><i className="fas fa-link text-[7px]"></i> {src.title || 'Source'}</a>
                          ))}
                       </div>
                    </div>
                  )}
               </div>
             )}
          </div>
        )}

        {showDownloadDialog && selectedSurah && (
           <div className="fixed inset-0 z-[400] bg-[#011a14]/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
              <div className="max-w-md w-full glass-card p-10 rounded-[3rem] border-[#d4af37]/30 text-center">
                 <h3 className="text-xl font-black luxury-text uppercase mb-2">Transmission</h3>
                 <p className="text-[10px] font-black text-white/40 uppercase mb-10">{selectedSurah.englishName}</p>
                 {isDownloading ? (
                   <div className="space-y-6 py-10">
                      <div className="w-24 h-24 rounded-full bg-[#d4af37]/10 flex items-center justify-center mx-auto border-2 border-[#d4af37]/20 relative">
                         <i className="fas fa-cloud-arrow-down text-3xl text-[#d4af37] animate-bounce"></i>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="h-full bg-[#d4af37] transition-all" style={{ width: `${downloadProgress}%` }} />
                      </div>
                      <p className="text-[10px] font-black uppercase text-[#d4af37]">{downloadProgress}% Transferred</p>
                   </div>
                 ) : (
                   <div className="space-y-3">
                      <button onClick={() => downloadSurahByReciter(selectedSurah, RECITERS[0])} className="w-full bg-[#d4af37] text-[#011a14] py-4 rounded-2xl font-black uppercase">Start Transmission</button>
                      <button onClick={() => setShowDownloadDialog(false)} className="w-full border border-white/10 text-white/20 py-4 rounded-2xl font-black uppercase">Cancel</button>
                   </div>
                 )}
              </div>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;
