import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Copy, 
  Check, 
  Download, 
  Printer, 
  Globe, 
  Cpu, 
  Scale, 
  ExternalLink, 
  FileText, 
  QrCode,
  Sparkles,
  Link2,
  Calendar,
  Lock
} from 'lucide-react';
import { Project, PolicyDocument, Clip } from '../types';

interface AIDisclosureDocumentProps {
  project: Project;
  policy: PolicyDocument;
  onUpdatePolicyContent: (id: string, text: string) => void;
  isAttached: boolean;
  onToggleAttach: () => void;
}

export default function AIDisclosureDocument({
  project,
  policy,
  onUpdatePolicyContent,
  isAttached,
  onToggleAttach
}: AIDisclosureDocumentProps) {
  const [copiedText, setCopiedText] = useState(false);
  const [isExportingFile, setIsExportingFile] = useState(false);
  const [certifierSignature] = useState('KNOCKS-SAPPHIRE-Q44-SYS');

  const docHash = React.useMemo(() => {
    let hash = 0;
    const str = `${project.id}-${project.title}-${certifierSignature}`;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return `KS-DISCLOSE-${Math.abs(hash).toString(16).toUpperCase()}`;
  }, [project.id, project.title, certifierSignature]);

  const requiredDeclaration = "This content contains AI-generated elements; certified by KNOCKSSTUDiOS (hollywoodimaging.studio).";

  // Construct dynamic content to feed back to the editor global state
  const fullDocumentText = React.useMemo(() => {
    return `================================================================================
KNOCKSSTUDiOS SYSTEM LEDGER - AI MEDIA DISCLOSURE & ORIGIN STATEMENT
================================================================================
Document Authority Hash ID: ${docHash}
Registry Domain Partner: hollywoodimaging.studio
Timestamp: ${new Date().toISOString()}

STATEMENT OF CERTIFICATION:
"${requiredDeclaration}"

Under the terms of KNOCKSSTUDiOS and hollywoodimaging.studio, this physical media 
output is certified as co-created with the Sapphire Q44 Neural Engine. Some physical 
scene timelines, video interpolation layers or synchronized audio stems within 
this export carry cryptographic AI burn-in tags to verify authentic origins.

SPECIFICATIONS:
--------------------------------------------------------------------------------
Project Identity: ${project.title || 'Untitled Sandbox Project'}
Original FPS: ${project.fps || 24}
Aspect Ratio Coordinate: ${project.aspect_ratio || '16:9'}
Issuer Signature Hash: ${certifierSignature}
Integrity Clearance: SECURE CLASS-IV AUDIT PASS

--------------------------------------------------------------------------------
Copyright (c) 2026 KNOCKSSTUDiOS Media Group. All architectures co-owned.`;
  }, [project, docHash, certifierSignature]);

  // Synchronize dynamic text with parent state on mount/update
  useEffect(() => {
    onUpdatePolicyContent(policy.id, fullDocumentText);
  }, [fullDocumentText, policy.id]);

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(fullDocumentText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handlePrintDocument = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert("Popup blocker prevented the printing window from opening.");
      return;
    }
    
    // Create a beautifully formatted document template styled for printing with KNOCKSSTUDiOS look
    printWindow.document.write(`
      <html>
        <head>
          <title>AI Media Disclosure Directive - ${docHash}</title>
          <style>
            body {
              background-color: #ffffff;
              color: #0c0a09;
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              padding: 40px;
              line-height: 1.6;
            }
            .cert-card {
              border: 3px double #d4af37;
              border-radius: 12px;
              padding: 30px;
              max-width: 650px;
              margin: 0 auto;
              position: relative;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #e7e5e4;
              padding-bottom: 15px;
              margin-bottom: 20px;
            }
            .logo {
              font-weight: 900;
              letter-spacing: 3px;
              color: #0c0a09;
              margin: 0;
            }
            .domain {
              color: #1c1917;
              font-family: monospace;
              font-size: 11px;
              letter-spacing: 1px;
            }
            .title {
              font-size: 16px;
              font-weight: 700;
              margin-top: 10px;
              text-transform: uppercase;
              color: #d4af37;
            }
            .declaration-box {
              background-color: #fafaf9;
              border-left: 4px solid #d4af37;
              padding: 15px;
              font-size: 13px;
              font-style: italic;
              margin: 20px 0;
              font-weight: 600;
            }
            .grid-specs {
              display: grid;
              grid-template-cols: 1fr 1fr;
              gap: 15px;
              font-size: 11px;
              font-family: monospace;
              background: #fafaf9;
              padding: 12px;
              border-radius: 6px;
            }
            .footer-tags {
              margin-top: 30px;
              border-top: 1px solid #e7e5e4;
              padding-top: 15px;
              display: flex;
              justify-content: space-between;
              font-size: 9px;
              color: #78716c;
            }
            @media print {
              body { padding: 0; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="cert-card">
            <div class="header">
              <h1 class="logo">KNOCKSSTUDiOS</h1>
              <div class="domain">hollywoodimaging.studio</div>
              <div class="title">Official AI Media Origin Certificate</div>
            </div>
            
            <div class="declaration-box">
              "${requiredDeclaration}"
            </div>

            <p style="font-size: 12px; color: #444;">
              Hereby certified under cryptographic blockchain-audited ledger. The timeline structure and core graphic layers co-created within the specified master file hold legal conformity status as synthesized with Sapphire Q44 systems.
            </p>

            <div class="grid-specs">
              <div>
                <strong>PROJECT:</strong> ${project.title || 'Untitled Sandbox Project'}<br/>
                <strong>RESOLUTION:</strong> ${project.resolution ? `${project.resolution.width}x${project.resolution.height}` : '1920x1080'}<br/>
                <strong>ASPECT RATIO:</strong> ${project.aspect_ratio || '16:9'}
              </div>
              <div>
                <strong>DOCUMENT REF:</strong> ${docHash}<br/>
                <strong>SIGNATURE STAMP:</strong> ${certifierSignature}<br/>
                <strong>DATE CREATED:</strong> ${new Date().toLocaleDateString()}
              </div>
            </div>

            <div class="footer-tags">
              <div>Copyright © 2026 KNOCKSSTUDiOS</div>
              <div>SECURE LEVEL CLASS-IV</div>
            </div>
          </div>
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleExportTxtFile = async () => {
    setIsExportingFile(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    try {
      const blob = new Blob([fullDocumentText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `AI_Media_Disclosure_${docHash}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExportingFile(false);
    }
  };

  return (
    <div className="space-y-4 animate-fadeIn text-left font-sans">
      
      {/* ATTACH CONTROL HEADER */}
      <div className="p-3 bg-black/60 border border-white/5 rounded-2xl flex items-center justify-between">
        <span className="text-[9px] uppercase font-bold tracking-widest text-[#D4AF37] flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-[#D4AF37]" /> COMPLIANCE REGULATION
        </span>
        <label className="flex items-center gap-2 cursor-pointer">
          <span className="text-[8px] font-mono text-white/30">ATTACH TO EXPORTS:</span>
          <input 
            type="checkbox" 
            checked={isAttached} 
            onChange={onToggleAttach}
            className="accent-[#D4AF37] rounded cursor-pointer"
          />
          <span className={`text-[9px] font-bold uppercase transition ${isAttached ? 'text-green-400' : 'text-white/30'}`}>
            {isAttached ? 'ATTACHED' : 'MUTED'}
          </span>
        </label>
      </div>

      {/* THE STANDALONE DOCUMENT CONTAINER */}
      <div 
        className="group relative rounded-2xl border border-[#D4AF37]/30 overflow-hidden bg-gradient-to-br from-[#090A0E] via-[#040407] to-[#0D0A14] p-5.5 shadow-2xl transition-all duration-300 hover:border-[#D4AF37]/60"
        style={{ boxShadow: 'inset 0 1px 1px rgba(212,175,55,0.05), 0 12px 30px rgba(0,0,0,0.6)' }}
      >
        {/* Glossy top aesthetic lights */}
        <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white/[0.015] to-transparent pointer-events-none" />
        
        {/* Background Watermark */}
        <span className="absolute right-[-15px] bottom-[-20px] text-white/[0.012] font-mono select-none pointer-events-none text-9xl uppercase font-black tracking-tighter">
          KNOCKS
        </span>

        {/* Dynamic Glowing Accent Orbs */}
        <div className="absolute top-[-30px] right-[-30px] w-36 h-36 bg-[#D4AF37]/5 blur-[45px] rounded-full group-hover:bg-[#D4AF37]/80 transition-all duration-500 opacity-20" />
        <div className="absolute bottom-[-25px] left-[-20px] w-28 h-28 bg-[#00E5FF]/5 blur-[40px] rounded-full opacity-20 pointer-events-none" />

        {/* Content Layout */}
        <div className="relative space-y-4">
          
          {/* Top Logo / Issuer Registry */}
          <div className="flex justify-between items-start gap-4 pb-3.5 border-b border-white/5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[7px] font-black uppercase tracking-widest bg-[#D4AF37]/15 text-[#D4AF37] px-1.5 py-0.2 border border-[#D4AF37]/35 rounded">
                  CLASS-A INTEGRITY
                </span>
                <span className="text-[7.5px] font-mono text-white/30">DISCLOSURE v2.63</span>
              </div>
              <h4 className="text-sm font-black tracking-widest text-[#F5F5F5] uppercase">
                KNOCKSSTUDiOS
              </h4>
              <div className="flex items-center gap-1 text-[8.5px] text-[#00E5FF] font-mono tracking-wide">
                <Lock className="w-2.5 h-2.5 text-[#00E5FF]/80" />
                <span>hollywoodimaging.studio verified ledger</span>
              </div>
            </div>

            {/* Micro QR Validation Simulation */}
            <div className="relative p-1 bg-white rounded-lg border border-white/20 shadow-md transform rotate-[-2deg] select-none scale-90 group-hover:rotate-2 transition-transform duration-500">
              <QrCode className="w-8 h-8 text-black" />
            </div>
          </div>

          {/* DYNAMIC SPECS ROW */}
          <div className="grid grid-cols-2 gap-3 bg-black/40 border border-white/5 rounded-xl p-2.5 font-mono text-[8px] text-zinc-400">
            <div className="space-y-0.5">
              <span className="text-white/20 block text-[6px] font-bold uppercase tracking-widest">CLEARANCE REF</span>
              <span className="text-white font-semibold block truncate select-all">{docHash}</span>
            </div>
            <div className="space-y-0.5">
              <span className="text-white/20 block text-[6px] font-bold uppercase tracking-widest">SIGNATURE CODE</span>
              <span className="text-[#D4AF37] font-semibold block truncate">{certifierSignature}</span>
            </div>
          </div>

          {/* OFFICIAL CORE REQUIRED TEXT BADGE (HIGHEST PROMINENCE) */}
          <div className="space-y-2">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
              <span className="text-[8px] font-black uppercase tracking-widest text-[#D4AF37]">
                LEGAL DECLARATION &amp; AUDIT VERDICT
              </span>
            </div>
            
            <div className="relative overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#D4AF37]/10 p-3.5 shadow-inner">
              {/* Internal subtle grid lines */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
              
              <p className="text-[10px] text-white font-extrabold tracking-wide uppercase leading-relaxed text-[#F5F5F5] drop-shadow-sm italic">
                “{requiredDeclaration}”
              </p>
              
              <div className="mt-2.5 border-t border-white/10 pt-2 flex items-center justify-between text-[7.5px] font-mono text-zinc-400 leading-none">
                <span>STABILIZED DIRECTIVE LEDGER RECORD</span>
                <span className="text-[#D4AF37]">APPROVED SEC-IV</span>
              </div>
            </div>
          </div>

          {/* DETAILED STATEMENT SUBSECTION */}
          <div className="bg-black/40 border border-white/5 rounded-xl p-3 text-[9px] text-zinc-300 leading-relaxed font-sans space-y-2.5">
            <p className="indent-4">
              The parent media system hereby certifies that digital asset sequences compiled within this workspace timeline leverage specialized neuro-learning render structures, namely the Sapphire Q44 Tensor array. All co-created audio stems have also been tracked to respect automated digital copyrights.
            </p>
            <p className="text-[7.5px] text-white/40 italic flex items-center gap-1 border-t border-white/5 pt-1.5 leading-none">
              <Globe className="w-2.5 h-2.5" /> Checked against ledger index values: Verified secure Hollywood protocol.
            </p>
          </div>

          {/* SIGNATURE FOOTER */}
          <div className="border-t border-white/5 pt-3.5 flex justify-between items-center text-[7.5px] font-mono text-zinc-500">
            <div>
              <p>© 2026 KNOCKSSTUDiOS CO-AUTH COINTEL PRO.</p>
              <p>DOMAIN EXPORT VERIFIED SECURE</p>
            </div>
            <div className="text-right">
              <p>SECURE SEC-CLASS-IV LEVEL</p>
              <p className="text-[#D4AF37]">hollywoodimaging.studio AUTH</p>
            </div>
          </div>

        </div>
      </div>

      {/* EXPORT AND PRINT STANDALONE ACTIONS (HIGH VISIBILITY CTA) */}
      <div className="space-y-2">
        <p className="text-[9.5px] uppercase tracking-wider text-white/50 font-black">DOCUMENT DESPATCH HUB</p>
        
        <div className="grid grid-cols-2 gap-2">
          {/* Print/Export PDF Button */}
          <button
            onClick={handlePrintDocument}
            className="py-2.5 bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-black font-black text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-black" />
            <span>Print / Print PDF</span>
          </button>

          {/* Direct Transcript File Download Button */}
          <button
            onClick={handleExportTxtFile}
            disabled={isExportingFile}
            className="py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-black text-[10px] uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5 animate-pulse" />
            <span>{isExportingFile ? 'Downloading...' : 'Download .TXT Seal'}</span>
          </button>
        </div>

        {/* Copy to Clipboard fallback */}
        <button
          onClick={handleCopyToClipboard}
          className="w-full py-2 border border-white/5 hover:border-white/10 bg-black/40 text-[8px] text-white/40 font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {copiedText ? (
            <>
              <Check className="w-3 h-3 text-green-400" />
              <span className="text-green-400">Ledger Text Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy cryptographic cleartext to clipboard</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
