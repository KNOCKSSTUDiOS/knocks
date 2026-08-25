import React, { useState } from 'react';
import { 
  Shield, 
  Cpu, 
  Layers, 
  Globe, 
  BadgeCheck, 
  Calendar, 
  HardDrive, 
  Activity, 
  Copy, 
  Check, 
  Settings,
  Flame,
  Film,
  Sparkles,
  Link2
} from 'lucide-react';
import { Project, StudioIdentityCard } from '../types';

interface IdentityCardPresenterProps {
  project: Project;
  identityCards: StudioIdentityCard[];
  onSelectStudioCard: (id: string) => void;
}

export default function IdentityCardPresenter({
  project,
  identityCards,
  onSelectStudioCard
}: IdentityCardPresenterProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'studio' | 'project' | 'all'>('all');

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Find Cards
  const studioCard = identityCards.find(c => c.id === 'studio_knocks') || identityCards[0];
  const sapphireCard = identityCards.find(c => c.id === 'engine_sapphire');

  // Let's build a dedicated, reactive ProjectIdentityCard object
  const totalClipsCount = 
    (project.tracks?.video?.clips?.length || 0) + 
    (project.tracks?.audio?.clips?.length || 0) + 
    (project.tracks?.fx?.clips?.length || 0);

  return (
    <div className="space-y-4">
      {/* Tab Controls to filter identity card layouts */}
      <div className="flex border-b border-white/5 bg-black/40 p-1 rounded-lg">
        {(['all', 'studio', 'project'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1 text-[8px] font-black uppercase tracking-widest rounded-md transition-all ${
              activeTab === tab
                ? 'bg-gradient-to-r from-[#FF6A00] to-amber-500 text-black shadow shadow-orange-500/20'
                : 'text-white/40 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            {tab === 'all' && 'All Cards'}
            {tab === 'studio' && 'Studio (KNOCKS)'}
            {tab === 'project' && 'Project Lock'}
          </button>
        ))}
      </div>

      {/* RENDER STUDIO IDENTITY CARD */}
      {(activeTab === 'all' || activeTab === 'studio') && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-bold tracking-widest text-[#FF6A00] flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#FF6A00]" /> Studio Core Identity
            </span>
            <span className="text-[7px] font-mono text-white/30">Verified Ledger</span>
          </div>

          <div 
            className="group relative rounded-2xl border border-white/10 overflow-hidden bg-gradient-to-br from-[#0c0d12] via-[#040406] to-[#0d0a14] p-5 shadow-xl transition-all duration-300 hover:border-[#FF6A00]/40"
            style={{ boxShadow: 'inset 0 1px 1px rgba(255,106,0,0.05), 0 10px 20px rgba(0,0,0,0.4)' }}
          >
            {/* Glossy top lights overlay */}
            <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
            
            {/* Glowing neon orange/gold border back-circles */}
            <div className="absolute top-[-40px] right-[-40px] w-36 h-36 bg-[#FF6A00]/5 blur-[40px] rounded-full group-hover:bg-[#FF6A00]/10 transition-all duration-300" />
            <div className="absolute bottom-[-30px] left-[-30px] w-28 h-28 bg-[#00E5FF]/5 blur-[35px] rounded-full" />

            {/* Layout Grid */}
            <div className="relative space-y-4">
              
              {/* Card Header (Logo & Authority metadata) */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7px] font-black uppercase tracking-wider bg-[#FF6A00]/15 text-[#FF6A00] px-1 py-0.2 border border-[#FF6A00]/30 rounded">
                      CLASS-A SYSTEM
                    </span>
                    <span className="text-[7px] font-mono text-white/30">
                      ID: {studioCard.id.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="text-sm font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-400 uppercase">
                    {studioCard.name}
                  </h4>
                  <div className="flex items-center gap-1 text-[8px] text-[#00E5FF] font-mono leading-none tracking-wide">
                    <Globe className="w-2.5 h-2.5" />
                    <span>{studioCard.registered_domains}</span>
                  </div>
                </div>

                {/* Sapphire Q44 Engine Visual Logo Mark */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/20 p-1.5 flex flex-col justify-between items-center transition group-hover:border-[#FF6A00]/60 relative z-10 select-none">
                    <Cpu className="w-4 h-4 text-[#00E5FF] animate-pulse" />
                    <span className="text-[5px] font-black tracking-tighter text-[#00E5FF] font-mono">Q44 SYSTEM</span>
                  </div>
                  {/* Outer rotation ring */}
                  <div className="absolute inset-[-4px] border border-dashed border-[#00E5FF]/10 rounded-2xl group-hover:rotate-45 transition-transform duration-700 pointer-events-none" />
                </div>
              </div>

              {/* Hardware specifications details banner */}
              <div className="grid grid-cols-2 gap-2 border-y border-white/5 py-2 font-mono text-[8px]">
                <div className="space-y-0.5">
                  <span className="text-white/30 block text-[6px] font-bold uppercase tracking-widest">HPC PROCESSING</span>
                  <span className="text-[#F5F5F5] font-semibold flex items-center gap-1">
                    <Settings className="w-2.5 h-2.5 text-zinc-400" />
                    {studioCard.device_grade}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-white/30 block text-[6px] font-bold uppercase tracking-widest">RENDER ENGINE</span>
                  <span className="text-[#00E5FF] font-semibold flex items-center gap-1">
                    <Flame className="w-2.5 h-2.5 text-[#00E5FF]" />
                    {sapphireCard?.name || 'Sapphire Core Q44'}
                  </span>
                </div>
              </div>

              {/* Legal Trademark Notice */}
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <BadgeCheck className="w-3 h-3 text-[#FF6A00]" />
                  <span className="text-[7px] font-bold uppercase tracking-widest text-[#FF6A00]">
                    LEGAL &amp; TRADEMARK DISCLOSURE
                  </span>
                </div>
                <div className="bg-black/40 border border-white/5 rounded-xl p-2.5 font-sans hover:bg-black/60 transition-colors">
                  <p className="text-[9px] text-white/70 leading-relaxed text-zinc-300">
                    {studioCard.legal_text}
                  </p>
                  <p className="text-[8px] text-white/40 italic mt-1.5 border-t border-white/5 pt-1">
                    Signature Token: <span className="text-[#00E5FF] font-mono italic">{studioCard.engine_signature}</span>
                  </p>
                </div>
              </div>

              {/* Interaction Row */}
              <div className="flex items-center justify-between text-[7px] font-mono text-white/30">
                <span className="font-semibold uppercase tracking-widest">LICENSED AUTH: {studioCard.owner_creator}</span>
                <button
                  onClick={() => handleCopyText(`${studioCard.name} | Verified Domain: ${studioCard.registered_domains} | Signature: ${studioCard.engine_signature} | Legal: ${studioCard.legal_text}`, 'studio')}
                  className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 hover:bg-[#FF6A00]/10 hover:text-[#FF6A00] border border-white/10 group-hover:border-[#FF6A00]/20 rounded transition cursor-pointer"
                >
                  {copiedId === 'studio' ? (
                    <>
                      <Check className="w-2.5 h-2.5 text-green-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-2.5 h-2.5" />
                      <span>Copy Card Spec</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* RENDER PROJECT IDENTITY CARD */}
      {(activeTab === 'all' || activeTab === 'project') && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase font-bold tracking-widest text-[#00E5FF] flex items-center gap-1">
              <Film className="w-3 h-3 text-[#00E5FF]" /> Active Project Lock Card
            </span>
            <span className="text-[7px] font-mono text-zinc-500">Live Telemetry</span>
          </div>

          <div 
            className="group relative rounded-2xl border border-white/10 overflow-hidden bg-gradient-to-br from-[#070b10] via-[#040508] to-[#0c0d12] p-5 shadow-xl transition-all duration-300 hover:border-[#00E5FF]/40"
            style={{ boxShadow: 'inset 0 1px 1px rgba(0,229,255,0.05), 0 10px 20px rgba(0,0,0,0.4)' }}
          >
            {/* Glowing cyan back-circles */}
            <div className="absolute top-[-40px] right-[-40px] w-36 h-36 bg-[#00E5FF]/5 blur-[40px] rounded-full group-hover:bg-[#00E5FF]/10 transition-all duration-300" />
            <div className="absolute bottom-[-30px] left-[-30px] w-28 h-28 bg-[#FF6A00]/5 blur-[35px] rounded-full pointer-events-none" />

            <div className="relative space-y-4">
              {/* Card Header (Project status and cryptographic registry metadata) */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[7px] font-black uppercase tracking-wider bg-[#00E5FF]/15 text-[#00E5FF] px-1 py-0.2 border border-[#00E5FF]/30 rounded">
                      ACTIVE STATE RECORD
                    </span>
                    <span className="text-[7px] font-mono text-zinc-500">
                      ID: {project.id ? project.id.toUpperCase() : 'PLACEHOLDER_ID'}
                    </span>
                  </div>
                  <h4 className="text-sm font-black tracking-wider text-white uppercase truncate max-w-[170px]">
                    {project.title || 'Untitled Sandbox Project'}
                  </h4>
                  <p className="text-[8px] text-zinc-400 font-mono leading-none tracking-wide italic">
                    {project.description || 'No active project description provided'}
                  </p>
                </div>

                {/* Render Frame Rate Seal */}
                <div className="w-11 h-11 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/5 flex flex-col justify-center items-center select-none rotate-[-3deg] group-hover:rotate-3 transition-transform duration-500">
                  <span className="text-[5px] font-bold text-zinc-400 uppercase leading-none">TARGET</span>
                  <span className="text-[12px] font-black text-white leading-tight font-sans">{project.fps || 24}</span>
                  <span className="text-[5px] text-[#00E5FF] font-mono tracking-wider leading-none">FPS</span>
                </div>
              </div>

              {/* Dynamic Project Metadata Placeholders */}
              <div className="grid grid-cols-3 gap-2 border-y border-white/5 py-2 font-mono text-[8px] text-zinc-300">
                <div className="space-y-0.5">
                  <span className="text-white/20 block text-[6px] font-bold uppercase tracking-widest">ASPECT RATIO</span>
                  <span className="text-[#00E5FF] font-semibold">{project.aspect_ratio || '16:9'}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-white/20 block text-[6px] font-bold uppercase tracking-widest">RESOLUTION</span>
                  <span className="text-white font-semibold">
                    {project.resolution ? `${project.resolution.width}x${project.resolution.height}` : '1920x1080'}
                  </span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-white/20 block text-[6px] font-bold uppercase tracking-widest">TIMELINE COMP.</span>
                  <span className="text-amber-500 font-semibold">{totalClipsCount} Layers</span>
                </div>
              </div>

              {/* Project Specific Verification & Cryptographic Ledger Metas */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[7px] font-bold uppercase tracking-widest text-[#00E5FF]">
                  <span className="flex items-center gap-1"><Activity className="w-3 h-3 text-[#00E5FF]" /> Project Telemetry Hash</span>
                  <span className="text-zinc-500 font-mono lower-case">Auto-updated via system timeline</span>
                </div>
                
                <div className="bg-black/50 border border-white/5 rounded-xl p-2.5 font-mono text-[8.5px] text-zinc-400 space-y-1">
                  <div className="flex justify-between">
                    <span>CREATION DATE:</span>
                    <span className="text-white/70">{project.created_at ? new Date(project.created_at).toLocaleDateString() : '2026.06.17'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>TIMELINE UTCS:</span>
                    <span className="text-white/70">{project.updated_at ? new Date(project.updated_at).toLocaleTimeString() : '00:00:00'}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-white/5 text-[8px] text-[#00E5FF]">
                    <span>MEDIA SECURITY INDEX:</span>
                    <span className="font-semibold select-all">KS-PROJ-{project.id ? project.id.split('-')[0].toUpperCase() : 'SANDBOX-8A'}</span>
                  </div>
                </div>
              </div>

              {/* Interaction Row */}
              <div className="flex items-center justify-between text-[7px] font-mono text-white/30">
                <span className="font-semibold uppercase tracking-widest text-zinc-500">hollywoodimaging.studio verified catalog</span>
                <button
                  onClick={() => handleCopyText(`Project: "${project.title}" | Resolution: ${project.resolution?.width}x${project.resolution?.height} | Tracks Active: ${totalClipsCount} | Status: Live Sync`, 'project')}
                  className="flex items-center gap-1 px-1.5 py-0.5 bg-white/5 hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] border border-white/10 group-hover:border-[#00E5FF]/20 rounded transition cursor-pointer"
                >
                  {copiedId === 'project' ? (
                    <>
                      <Check className="w-2.5 h-2.5 text-green-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-2.5 h-2.5" />
                      <span>Copy Project Token</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
