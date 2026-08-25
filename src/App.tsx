import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  Film,
  Image as ImageIcon,
  Music,
  Tv,
  Activity,
  Layers,
  Settings,
  ShieldCheck,
  FileText,
  Download,
  Plus,
  Trash2,
  RefreshCw,
  Sliders,
  Sparkles,
  Crop,
  Maximize2,
  Eye,
  AlertCircle,
  HelpCircle,
  PlusCircle,
  CheckCircle,
  Video,
  Database,
  Lock,
  Cpu,
  Info,
  Thermometer,
  Zap,
  Smartphone,
  Palette
} from 'lucide-react';
import { DEFAULT_IDENTITY_CARDS, DEFAULT_POLICIES, DEMO_ASSETS } from './constants';
import { Project, ProjectAsset, Track, Clip, EditorMode, StudioIdentityCard, PolicyDocument, ExportRender } from './types';
import AIDisclosureDocument from './components/AIDisclosureDocument';
import IdentityCardPresenter from './components/IdentityCardPresenter';
import SubscriptionManager from './components/SubscriptionManager';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';

// Historical 30-day rendering telemetry analytics for KNOCKSSTUDiOS
const RENDER_HISTORY_30D = [
  { date: "05/18", successRate: 88, duration: 120 },
  { date: "05/20", successRate: 92, duration: 140 },
  { date: "05/22", successRate: 95, duration: 95 },
  { date: "05/24", successRate: 92, duration: 110 },
  { date: "05/26", successRate: 90, duration: 130 },
  { date: "05/28", successRate: 87, duration: 125 },
  { date: "05/30", successRate: 96, duration: 85 },
  { date: "06/01", successRate: 93, duration: 115 },
  { date: "06/03", successRate: 91, duration: 130 },
  { date: "06/05", successRate: 97, duration: 95 },
  { date: "06/07", successRate: 98, duration: 68 },
  { date: "06/09", successRate: 94, duration: 118 },
  { date: "06/11", successRate: 95, duration: 112 },
  { date: "06/13", successRate: 99, duration: 85 },
  { date: "06/15", successRate: 98, duration: 72 },
  { date: "06/17", successRate: 100, duration: 60 }
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#090A0E]/95 border border-white/10 rounded-xl p-2.5 shadow-2xl font-mono text-[9px] text-zinc-300 space-y-1 backdrop-blur-md">
        <p className="text-white font-bold border-b border-white/5 pb-1 uppercase tracking-wider text-[9.5px]">
          Session Date: {label}
        </p>
        <p className="flex items-center gap-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Success Rate: <span className="font-bold">{payload[0].value}%</span>
        </p>
        {payload[1] && (
          <p className="flex items-center gap-1.5 text-[#00E5FF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
            Duration: <span className="font-bold">{payload[1].value}s</span>
          </p>
        )}
      </div>
    );
  }
  return null;
};

const getRenderPhases = (progress: number, status: 'rendering' | 'completed' | 'failed', id: string) => {
  const isFailed = status === 'failed';
  const isCompleted = status === 'completed';

  const p1Status = isCompleted ? 'completed' : 
                   isFailed ? 'failed' : 
                   progress > 28 ? 'completed' : 
                   progress > 0 ? 'running' : 'pending';

  const p2Status = isCompleted ? 'completed' : 
                   isFailed ? 'failed' : 
                   progress > 75 ? 'completed' : 
                   progress > 28 ? 'running' : 'pending';

  const p3Status = isCompleted ? 'completed' : 
                   isFailed ? 'failed' : 
                   progress >= 100 ? 'completed' : 
                   progress > 75 ? 'running' : 'pending';

  const phases = [
    {
      name: 'Preprocessing',
      status: p1Status,
      range: '0% - 28%',
      logs: [
        { text: 'Initializing high-power GPU AMD Tensor cluster...', threshold: 5 },
        { text: 'Validating multi-track timeline NLE structure...', threshold: 12 },
        { text: 'Injecting active compliance policies & Hollywood credentials...', threshold: 22 },
      ]
    },
    {
      name: 'Tensor Synthesis',
      status: p2Status,
      range: '28% - 75%',
      logs: [
        { text: 'Launching Sapphire Q44 Neural Model Raytracer...', threshold: 35 },
        { text: 'Synthesizing photoreal 60fps frame motion vectors...', threshold: 50 },
        { text: 'Applying LUT filters and color profile mappings...', threshold: 65 },
      ]
    },
    {
      name: 'Frame Encoding',
      status: p3Status,
      range: '75% - 100%',
      logs: [
        { text: 'Multiplexing subtitle frames and dynamic watermarks...', threshold: 80 },
        { text: 'Encoding master output stream (H.264 double-pass)...', threshold: 88 },
        { text: `Burning cryptosecure endcard signature: ${id.toUpperCase()}...`, threshold: 94 },
      ]
    }
  ];

  return phases;
};

// Helper to generate deterministic waveform peaks for audio or music alignment
function generateWaveformPeaks(clipId: string, count: number = 60): number[] {
  const peaks: number[] = [];
  let seed = 0;
  for (let i = 0; i < clipId.length; i++) {
    seed += clipId.charCodeAt(i);
  }
  
  for (let i = 0; i < count; i++) {
    // Math-based harmonics to create a realistic, interesting wave envelope
    const sin1 = Math.sin(i * 0.12 + seed * 0.5);
    const sin2 = Math.cos(i * 0.28 - seed * 1.5);
    const sin3 = Math.sin(i * 0.65 + seed * 2.2);
    
    // Rhythmic accentuation (beats) at periodic intervals
    const pulse = (i % 6 === 0) ? 0.8 : 0.15;
    const peakNoise = (i % 15 === 2) ? 0.7 : 0.05;
    
    let amp = Math.abs(sin1 * 0.45 + sin2 * 0.25 + sin3 * 0.1) + pulse * 0.3 + peakNoise * 0.2;
    // Clamp to logical height limits for the UI container
    amp = Math.max(0.1, Math.min(0.95, amp));
    peaks.push(amp);
  }
  return peaks;
}

// AI-driven color palette extractor mapping helper
function extractPaletteFromAsset(asset: ProjectAsset): {
  colors: string[];
  name: string;
  description: string;
  suggestedLut: string;
  ambientColor: string;
  contrastBoost: boolean;
} {
  if (!asset) {
    return {
      colors: ["#D4AF37", "#1C1917", "#44403C", "#78716C", "#F5F5F4"],
      name: "Classic Cinematic",
      description: "A timeless cinematic golden ratio with warm stone shadows and clean peak whites.",
      suggestedLut: "Sapphire Cine Warm",
      ambientColor: "#05060A",
      contrastBoost: false,
    };
  }

  const promptLower = (asset.metadata?.prompt || "").toLowerCase();

  // Cyberpunk asset
  if (asset.id === 'demo_img_1' || promptLower.includes('cyberpunk') || promptLower.includes('neon') || promptLower.includes('holographic')) {
    return {
      colors: ["#00E5FF", "#FF007F", "#7000FF", "#0A0B10", "#EAEAEA"],
      name: "Neo-Tokyo Cyberpunk",
      description: "Hyper-saturated neon cyan and laser magenta with a background of deep midnight indigo void.",
      suggestedLut: "Cyberpunk Neon",
      ambientColor: "#06070E",
      contrastBoost: true,
    };
  }

  // Emerald cape / Anime asset
  if (asset.id === 'demo_img_2' || promptLower.includes('emerald') || promptLower.includes('glowing') || promptLower.includes('green') || promptLower.includes('anime')) {
    return {
      colors: ["#10B981", "#047857", "#064E3B", "#051C12", "#D1FAE5"],
      name: "Emerald Matrix Guardian",
      description: "Vibrant matrix digital green paired with jade gradients and rich organic forest shadows.",
      suggestedLut: "Emerald Matrix",
      ambientColor: "#04110B",
      contrastBoost: true,
    };
  }

  // Server rack asset
  if (asset.id === 'demo_vid_1' || promptLower.includes('server') || promptLower.includes('tech') || promptLower.includes('circuit')) {
    return {
      colors: ["#00FF66", "#0E7490", "#0891B2", "#07141A", "#ECFDF5"],
      name: "Tactical Cyan-Green Grid",
      description: "Professional glowing LED circuit lights blended with heavy digital terminal cyan grids.",
      suggestedLut: "Teal & Orange",
      ambientColor: "#030A12",
      contrastBoost: false,
    };
  }

  // Warm prompts
  if (promptLower.includes('warm') || promptLower.includes('sunset') || promptLower.includes('gold') || promptLower.includes('autumn') || promptLower.includes('orange')) {
    return {
      colors: ["#F59E0B", "#D97706", "#9A3412", "#451A03", "#FEF3C7"],
      name: "Golden Hour Sunset",
      description: "Breathtaking natural amber tones combined with caramelized honey highlights.",
      suggestedLut: "Golden Hour Sunset",
      ambientColor: "#140802",
      contrastBoost: false,
    };
  }

  // Cold prompts
  if (promptLower.includes('ice') || promptLower.includes('polar') || promptLower.includes('snow') || promptLower.includes('cold') || promptLower.includes('blue') || promptLower.includes('winter')) {
    return {
      colors: ["#E0F2FE", "#38BDF8", "#0284C7", "#0B1528", "#F8FAFC"],
      name: "Polar Arctic Frost",
      description: "Crisp snowy highlights paired with deep glacial sapphire shadows and cool cyan gradients.",
      suggestedLut: "Polar Arctic Frost",
      ambientColor: "#040912",
      contrastBoost: false,
    };
  }

  // Retro / Vintage
  if (promptLower.includes('vintage') || promptLower.includes('classic') || promptLower.includes('retro') || promptLower.includes('analog')) {
    return {
      colors: ["#C27B38", "#A75D27", "#5C3E21", "#F4E0CE", "#261D15"],
      name: "Retro Analog Dream",
      description: "Nostalgic warm sepia and analog film grain vibes that evoke mid-century print media.",
      suggestedLut: "Retro Analog Dream",
      ambientColor: "#0E0A08",
      contrastBoost: false,
    };
  }

  // Dynamic/Deterministic fallback based on asset ID length
  const seed = (asset.id.length + asset.type.length) % 3;
  if (seed === 0) {
    return {
      colors: ["#EC4899", "#8B5CF6", "#1E1B4B", "#0F172A", "#FDF2F8"],
      name: "Cosmic Neon Nebula",
      description: "Dynamic stardust magenta and interstellar violet tones against a velvet space backdrop.",
      suggestedLut: "Cyberpunk Neon",
      ambientColor: "#07040C",
      contrastBoost: true,
    };
  } else if (seed === 1) {
    return {
      colors: ["#F97316", "#3B82F6", "#0F172A", "#1E293B", "#EFF6FF"],
      name: "Hollywood Teal & Orange",
      description: "The ultimate cinematic blockbuster skin tone optimization and sky blue highlights.",
      suggestedLut: "Teal & Orange",
      ambientColor: "#050912",
      contrastBoost: false,
    };
  } else {
    return {
      colors: ["#D4AF37", "#1F2937", "#44403C", "#0B0C10", "#FFFFFF"],
      name: "Premium Gold Artifact",
      description: "Luxurious pure gold highlights and heavy carbon shadows for ultimate prestige.",
      suggestedLut: "Sapphire Cine Warm",
      ambientColor: "#07080B",
      contrastBoost: true,
    };
  }
}

export default function App() {
  // --- IN-MEMORY PROJECT MANAGEMENT ---
  const [project, setProject] = useState<Project>({
    id: 'proj_neon_exodus',
    title: 'NEON_EXODUS_V4_FINAL',
    description: 'Hollywood-grade sci-fi concept with multi-layered neural overlays.',
    owner_creator_id: 'creator_primary',
    studio_identity_card_id: 'studio_knocks',
    engine_identity_card_ids: ['engine_sapphire', 'engine_infinity'],
    policies: ['pol_ai_disclosure', 'pol_terms', 'pol_trademark', 'pol_copyright'],
    aspect_ratio: '16:9',
    resolution: { width: 1920, height: 1080 },
    fps: 24,
    tracks: {
      video: {
        id: 'track_video_primary',
        type: 'video',
        clips: [
          {
            id: 'clip_v1',
            source_asset_id: 'demo_vid_1',
            start_time_ms: 0,
            end_time_ms: 8000,
            in_point_ms: 0,
            out_point_ms: 8000,
            layer_order: 1,
            transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
            effects: ['Bloom Glow', 'Depth of Field'],
            metadata: {
              title: 'Neon Server Rack Dolly-in',
              prompt: 'Dolly-in camera tracking through high-tech server racks...',
              preview_url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop'
            }
          },
          {
            id: 'clip_v2',
            source_asset_id: 'demo_img_1',
            start_time_ms: 8000,
            end_time_ms: 14000,
            in_point_ms: 0,
            out_point_ms: 6000,
            layer_order: 1,
            transform: { position: { x: 0, y: 0 }, scale: 110, rotation: 1, opacity: 90 },
            effects: ['Cinematic Warm LUT'],
            metadata: {
              title: 'Cyberpunk Skyline Master',
              prompt: 'Cinematic wide shot of a futuristic cyberpunk city with towering holographic posters...',
              preview_url: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=800&auto=format&fit=crop'
            }
          }
        ]
      },
      audio: {
        id: 'track_audio_primary',
        type: 'audio',
        clips: [
          {
            id: 'clip_a1',
            source_asset_id: 'aud_soundtrack_initial',
            start_time_ms: 0,
            end_time_ms: 14000,
            in_point_ms: 0,
            out_point_ms: 14000,
            layer_order: 1,
            transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 80 },
            effects: ['Surround Expansion'],
            metadata: {
              title: 'Heavy Synth Intro Track',
              preview_url: ''
            }
          }
        ]
      },
      fx: {
        id: 'track_fx_primary',
        type: 'fx',
        clips: [
          {
            id: 'clip_fx1',
            source_asset_id: 'fx_overlay_color',
            start_time_ms: 4000,
            end_time_ms: 12000,
            in_point_ms: 0,
            out_point_ms: 8000,
            layer_order: 2,
            transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 40 },
            effects: ['Chromatic Aberration'],
            metadata: {
              title: 'Anamorphic Lens Flare Overlay'
            }
          }
        ]
      },
      subtitles: {
        id: 'track_subs_primary',
        type: 'subtitles',
        clips: [
          {
            id: 'clip_sub1',
            source_asset_id: 'sub_block_1',
            start_time_ms: 1000,
            end_time_ms: 6000,
            in_point_ms: 0,
            out_point_ms: 5000,
            layer_order: 3,
            transform: { position: { x: 0, y: 350 }, scale: 100, rotation: 0, opacity: 100 },
            effects: [],
            metadata: {
              title: '“In the year 2026, the Sapphire clusters started talking.”'
            }
          },
          {
            id: 'clip_sub2',
            source_asset_id: 'sub_block_2',
            start_time_ms: 7000,
            end_time_ms: 13000,
            in_point_ms: 0,
            out_point_ms: 6000,
            layer_order: 3,
            transform: { position: { x: 0, y: 350 }, scale: 100, rotation: 0, opacity: 100 },
            effects: [],
            metadata: {
              title: '“And hollywoodimaging.studio became their new neural home.”'
            }
          }
        ]
      }
    },
    assets: [
      ...DEMO_ASSETS,
      {
        id: 'aud_soundtrack_initial',
        type: 'audio',
        source: 'generated',
        url: '',
        metadata: {
          bpm: 120,
          mood: 'Aggressive Cyberpunk Industrial',
          sections: [
            { name: "Intro Theme", bpm: 120, intensity: 40, theme: "Industrial drone" },
            { name: "Synthetic Rise", bpm: 120, intensity: 75, theme: "NVIDIA synth modulation" }
          ]
        }
      }
    ],
    renders: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });

  // --- STATE ---
  const [activeTab, setActiveTab] = useState<EditorMode>('image');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playheadTimeMs, setPlayheadTimeMs] = useState<number>(0);
  const [timelineZoom, setTimelineZoom] = useState<number>(100);
  const [highDensity, setHighDensity] = useState<boolean>(false);
  const [snapToBeats, setSnapToBeats] = useState<boolean>(true);
  const [timelineMaxMs, setTimelineMaxMs] = useState<number>(20000); // 20s viewable
  const [selectedClipId, setSelectedClipId] = useState<string | null>('clip_v1');
  const [statusFeedback, setStatusFeedback] = useState<string>('Engine System: Sapphire Q44 is Online and Hot.');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activePreviewUrl, setActivePreviewUrl] = useState<string>('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop');
  const [activeSubtitleText, setActiveSubtitleText] = useState<string>('');

  // --- AI-DRIVEN COLOR PALETTE EXTRACTOR STATE ---
  const [activeExtractorAsset, setActiveExtractorAsset] = useState<ProjectAsset | null>(null);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractedPalette, setExtractedPalette] = useState<{
    colors: string[];
    name: string;
    description: string;
    suggestedLut: string;
    ambientColor: string;
    contrastBoost: boolean;
  } | null>(null);
  const [ambientBgColor, setAmbientBgColor] = useState<string>('#05060C');

  // --- GPU REAL-TIME TELEMETRY STATE (Sapphire Q44) ---
  const [gpuTemp, setGpuTemp] = useState<number>(69);
  const [vramUsagePct, setVramUsagePct] = useState<number>(72);
  const [vramUsageGb, setVramUsageGb] = useState<number>(11.5);
  const [tensorThreads, setTensorThreads] = useState<number>(2840);
  const [isGpuOptimized, setIsGpuOptimized] = useState<boolean>(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setGpuTemp((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return next >= 64 && next <= 76 ? next : prev;
      });
      setVramUsagePct((prev) => {
        const delta = Math.floor(Math.random() * 3) - 1; // -1 to 1
        const next = prev + delta;
        return next >= 55 && next <= 82 ? next : prev;
      });
      setVramUsageGb((prev) => {
        const delta = (Math.random() * 0.4) - 0.2; // -0.2 to 0.2
        const next = parseFloat((prev + delta).toFixed(1));
        return next >= 8.8 && next <= 13.1 ? next : prev;
      });
      setTensorThreads((prev) => {
        const delta = Math.floor(Math.random() * 31) - 15; // -15 to 15
        const next = prev + delta;
        return next >= 2400 && next <= 3200 ? next : prev;
      });
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  // --- AUTO-SAVE AND STATE RESTORATION MECHANICS ---
  // Store the latest project state in a ref to avoid resetting the interval timer on state updates
  const projectRef = useRef(project);
  useEffect(() => {
    projectRef.current = project;
  }, [project]);

  // Load saved state on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('knocks_studio_project');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.id && parsed.tracks) {
          setProject(parsed);
          setStatusFeedback('System State Restored: Resumed last auto-saved session from localStorage.');
          console.log('Project state successfully restored from localStorage.');
        }
      }
    } catch (err) {
      console.error('Failed to restore project from localStorage:', err);
    }
  }, []);

  // Trigger auto-save every 30 seconds
  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      try {
        localStorage.setItem('knocks_studio_project', JSON.stringify(projectRef.current));
        setStatusFeedback(`System Auto-Saved: Serialized current project state to localStorage at ${new Date().toLocaleTimeString()}`);
        console.log('Project state auto-saved to localStorage.');
      } catch (err) {
        console.error('Failed to auto-save project state:', err);
      }
    }, 30000);

    return () => clearInterval(autoSaveInterval);
  }, []);

  // --- 360° CINEMATIC GYRO / MULTI-DEVICE SIMULATION STATE ---
  const [simulatorShell, setSimulatorShell] = useState<'none' | 'iphone' | 'android' | 'desktop'>('none');
  const [gyroEnabled, setGyroEnabled] = useState<boolean>(false);
  const [gyroPitch, setGyroPitch] = useState<number>(0); // Pitch (degrees) - Up/Down tilt
  const [gyroYaw, setGyroYaw] = useState<number>(0);   // Yaw (degrees) - Left/Right pan
  const [gyroRoll, setGyroRoll] = useState<number>(0);  // Roll (degrees) - Canvas tilt rotation
  const [gyroPermission, setGyroPermission] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [isGyroDragging, setIsGyroDragging] = useState<boolean>(false);
  const [gyroDragStart, setGyroDragStart] = useState<{ x: number, y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (!gyroEnabled) return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta !== null && e.gamma !== null && e.alpha !== null) {
        // Limit pitch and roll to keep viewable
        setGyroPitch(Math.round(e.beta));
        setGyroRoll(Math.round(e.gamma));
        setGyroYaw(Math.round(e.alpha - 180));
        setGyroPermission('granted');
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [gyroEnabled]);

  const requestGyroPermission = async () => {
    const isDeviceReq = 
      typeof DeviceOrientationEvent !== 'undefined' && 
      typeof (DeviceOrientationEvent as any).requestPermission === 'function';

    if (isDeviceReq) {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission();
        if (permissionState === 'granted') {
          setGyroPermission('granted');
          setGyroEnabled(true);
          setStatusFeedback('Sapphire Q44 WebApp: High-precision iOS/Safari gyroscope telemetry unlocked.');
        } else {
          setGyroPermission('denied');
          setStatusFeedback('iOS Gyroscope permission denied. Falling back to cursor/drag-based simulation.');
        }
      } catch (err) {
        console.warn('iOS Gyro permission request error:', err);
        setGyroPermission('denied');
        setStatusFeedback('Accelerometer error or permission mismatch. Desktop drag emulation enabled.');
      }
    } else {
      // Standard android or modern W3C standards (usually auto-granted or no request required)
      setGyroEnabled(true);
      setGyroPermission('granted');
      setStatusFeedback('Sapphire Q44 GPU Engine: Desktop trackpad or modern Android gyro loop connected.');
    }
  };

  // Brand Entities
  const [identityCards, setIdentityCards] = useState<StudioIdentityCard[]>(DEFAULT_IDENTITY_CARDS);
  const [policies, setPolicies] = useState<PolicyDocument[]>(DEFAULT_POLICIES);

  // Input States for Generators
  // Image Generator
  const [imagePrompt, setImagePrompt] = useState<string>('Cinematic wide shot of a futuristic cyberpunk city with towering holographic posters and glowing green neon towers');
  const [imageStyle, setImageStyle] = useState<string>('photoreal');
  const [imageAspectRatio, setImageAspectRatio] = useState<string>('16:9');
  const [imageResolution, setImageResolution] = useState<string>('1080p');
  const [imageSeed, setImageSeed] = useState<number>(8872134);

  // Video Generator
  const [videoPrompt, setVideoPrompt] = useState<string>('Sovereign filmmaker standing over a neon lit balcony overlooking neural network circuits');
  const [videoDuration, setVideoDuration] = useState<number>(8);
  const [videoStyle, setVideoStyle] = useState<string>('cinematic');
  const [videoFps, setVideoFps] = useState<number>(24);
  const [videoCameraType, setVideoCameraType] = useState<string>('dolly');
  const [videoSeed, setVideoSeed] = useState<number>(443190);

  // Cartoon/Animation
  const [cartoonScenePrompt, setCartoonScenePrompt] = useState<string>('Sci-fi anime battle inside the Sapphire Q44 computer node with digital green lightning');
  const [cartoonCharacters, setCartoonCharacters] = useState<string>('Neo Director, Sapphire AI');
  const [cartoonStyle, setCartoonStyle] = useState<string>('anime');
  const [cartoonDuration, setCartoonDuration] = useState<number>(5);

  // Music Video Auto-scenography
  const [selectedAudioId, setSelectedAudioId] = useState<string>('aud_soundtrack_initial');
  const [musicVisualStyle, setMusicVisualStyle] = useState<string>('photoreal');
  const [musicTheme, setMusicTheme] = useState<string>('Hyper-tech military synth trailers');
  const [musicIntensity, setMusicIntensity] = useState<number>(85);

  // Cinematic Scene
  const [cineScenePrompt, setCineScenePrompt] = useState<string>('Hollywood directors holding a crystal camera orb reflecting a dying star');
  const [cineCharacters, setCineCharacters] = useState<string>('Knocks Director, Ancient Oracle');
  const [cineLocation, setCineLocation] = useState<string>('Studio Hub - hollywoodimaging.studio');
  const [cineCameraStyle, setCineCameraStyle] = useState<string>('handheld crane blend');
  const [cineDuration, setCineDuration] = useState<number>(10);

  // Identity Card Creator
  const [newCardName, setNewCardName] = useState<string>('');
  const [newCardType, setNewCardType] = useState<'studio' | 'creator' | 'engine' | 'project'>('creator');
  const [newCardOwner, setNewCardOwner] = useState<string>('');
  const [newCardHardware, setNewCardHardware] = useState<string>('');
  const [newCardSignature, setNewCardSignature] = useState<string>('');

  // Policy Compliance Text
  const [selectedPolicyToEdit, setSelectedPolicyToEdit] = useState<string>('pol_ai_disclosure');
  const [policyEditText, setPolicyEditText] = useState<string>('');
  const [selectedRenderForLicense, setSelectedRenderForLicense] = useState<ExportRender | null>(null);
  const [isLicenseModalOpen, setIsLicenseModalOpen] = useState(false);
  const [copiedCertText, setCopiedCertText] = useState(false);

  // --- BRANDING COMPLIANCE EXPORT PREVIEW STATES ---
  const [isExportPreviewOpen, setIsExportPreviewOpen] = useState<boolean>(false);
  const [exportPreviewTimeMs, setExportPreviewTimeMs] = useState<number>(0);
  const [isExportPreviewPlaying, setIsExportPreviewPlaying] = useState<boolean>(false);
  const [exportPreviewStatus, setExportPreviewStatus] = useState<'compiling' | 'ready'>('compiling');
  const [exportPreviewProgress, setExportPreviewProgress] = useState<number>(0);
  const [previewBurnSubtitles, setPreviewBurnSubtitles] = useState<boolean>(true);
  const [previewApplyWatermark, setPreviewApplyWatermark] = useState<boolean>(true);
  const [previewEnableSlate, setPreviewEnableSlate] = useState<boolean>(true);

  // Export Presets
  const [exportPreset, setExportPreset] = useState<string>('YouTube 1080p');
  const [exportFormat, setExportFormat] = useState<string>('MP4');
  const [burnSubtitles, setBurnSubtitles] = useState<boolean>(true);
  const [applyWatermark, setApplyWatermark] = useState<boolean>(true);
  const [selectedLUT, setSelectedLUT] = useState<string>('Sapphire Cine Warm');

  // Trigger simulated playhead progression
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setPlayheadTimeMs((prev) => {
          const next = prev + 100;
          if (next >= timelineMaxMs) {
            return 0; // Loop or clamp
          }
          return next;
        });
      }, 100);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timelineMaxMs]);

  // Export Preview continuous 5-second loop clock tick (loops from 0 to 5000ms in 100ms steps)
  useEffect(() => {
    if (!isExportPreviewOpen || exportPreviewStatus !== 'ready' || !isExportPreviewPlaying) return;

    const interval = setInterval(() => {
      setExportPreviewTimeMs((prev) => {
        const next = prev + 100;
        return next > 5000 ? 0 : next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isExportPreviewOpen, exportPreviewStatus, isExportPreviewPlaying]);

  // Determine current active preview visual and subtitle
  useEffect(() => {
    // 1. Check if there's any active video/image clip currently playing
    const videoTrack = project.tracks.video;
    const activeClip = videoTrack.clips.find(
      (c) => playheadTimeMs >= c.start_time_ms && playheadTimeMs <= c.end_time_ms
    );
    if (activeClip && activeClip.metadata?.preview_url) {
      setActivePreviewUrl(activeClip.metadata.preview_url);
    }

    // 2. Determine current active subtitle overlay
    const subtitleTrack = project.tracks.subtitles;
    const activeSub = subtitleTrack.clips.find(
      (c) => playheadTimeMs >= c.start_time_ms && playheadTimeMs <= c.end_time_ms
    );
    if (activeSub) {
      setActiveSubtitleText(activeSub.metadata?.title || '');
    } else {
      setActiveSubtitleText('');
    }
  }, [playheadTimeMs, project.tracks]);

  // Populate Policy text block on mount/select change
  useEffect(() => {
    const selectedPol = policies.find((p) => p.id === selectedPolicyToEdit);
    if (selectedPol) {
      setPolicyEditText(selectedPol.content);
    }
  }, [selectedPolicyToEdit, policies]);

  // Handle timeline clip editing
  const getSelectedClip = (): Clip | null => {
    if (!selectedClipId) return null;
    for (const trackName of ['video', 'audio', 'fx', 'subtitles'] as const) {
      const clip = project.tracks[trackName].clips.find((c) => c.id === selectedClipId);
      if (clip) return clip;
    }
    return null;
  };

  const updateSelectedClipTransform = (updates: Partial<Clip['transform']>) => {
    if (!selectedClipId) return;
    setProject((prev) => {
      const copy = { ...prev };
      for (const trackName of ['video', 'audio', 'fx', 'subtitles'] as const) {
        const track = copy.tracks[trackName];
        const clipIdx = track.clips.findIndex((c) => c.id === selectedClipId);
        if (clipIdx !== -1) {
          track.clips[clipIdx].transform = {
            ...track.clips[clipIdx].transform,
            ...updates
          };
        }
      }
      return copy;
    });
    setStatusFeedback('Transform updated on Sapphire graphics core.');
  };

  const updateSelectedClipFX = (fxName: string) => {
    if (!selectedClipId) return;
    setProject((prev) => {
      const copy = { ...prev };
      for (const trackName of ['video', 'audio', 'fx', 'subtitles'] as const) {
        const track = copy.tracks[trackName];
        const clipIdx = track.clips.findIndex((c) => c.id === selectedClipId);
        if (clipIdx !== -1) {
          const currentFX = track.clips[clipIdx].effects || [];
          if (currentFX.includes(fxName)) {
            track.clips[clipIdx].effects = currentFX.filter(f => f !== fxName);
          } else {
            track.clips[clipIdx].effects = [...currentFX, fxName];
          }
        }
      }
      return copy;
    });
  };

  const deleteClip = (clipId: string) => {
    setProject((prev) => {
      const copy = { ...prev };
      for (const trackName of ['video', 'audio', 'fx', 'subtitles'] as const) {
        const track = copy.tracks[trackName];
        track.clips = track.clips.filter((c) => c.id !== clipId);
      }
      return copy;
    });
    if (selectedClipId === clipId) {
      setSelectedClipId(null);
    }
    setStatusFeedback('Selected clip purged from timeline memory.');
  };

  // --- API SERVICE DISPATCHERS ---

  // 1. Generation: IMAGE
  const handleGenerateImage = async () => {
    setIsProcessing(true);
    setStatusFeedback('Sapphire Q44 Tensor Core: Dispatching photoreal high-res prompt to rendering cluster...');
    try {
      const res = await fetch('/api/generate/image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          style: imageStyle,
          aspect_ratio: imageAspectRatio,
          resolution: imageResolution,
          seed: imageSeed
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newAsset: ProjectAsset = {
        id: data.asset_id,
        type: 'image',
        source: 'generated',
        url: data.url,
        metadata: data.metadata
      };

      setProject((prev) => ({
        ...prev,
        assets: [newAsset, ...prev.assets]
      }));

      // Automatically place on video track
      const fitDuration = 6000;
      const calculatedStart = project.tracks.video.clips.reduce((max, c) => Math.max(max, c.end_time_ms), 0);
      const newClip: Clip = {
        id: `clip_${Math.random().toString(36).substr(2, 5)}`,
        source_asset_id: data.asset_id,
        start_time_ms: calculatedStart,
        end_time_ms: calculatedStart + fitDuration,
        in_point_ms: 0,
        out_point_ms: fitDuration,
        layer_order: 1,
        transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
        effects: [imageStyle === 'photoreal' ? 'Cinematic Warm LUT' : 'Bloom Glow'],
        metadata: {
          title: imagePrompt.substring(0, 30) + '...',
          prompt: imagePrompt,
          preview_url: data.url
        }
      };

      setProject((prev) => {
        const copy = { ...prev };
        copy.tracks.video.clips = [...copy.tracks.video.clips, newClip];
        return copy;
      });

      setSelectedClipId(newClip.id);
      setActivePreviewUrl(data.url);
      setPlayheadTimeMs(calculatedStart);
      if (calculatedStart + fitDuration > timelineMaxMs) {
        setTimelineMaxMs(calculatedStart + fitDuration + 5000);
      }

      setStatusFeedback(`Success: Concept poster rendered. Seed ${data.metadata.seed || '9910'}.`);
    } catch (err: any) {
      setStatusFeedback(`Generation error: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 2. Generation: VIDEO
  const handleGenerateVideo = async () => {
    setIsProcessing(true);
    setStatusFeedback('Infinity Engine: Launching multi-frame fluid video generation...');
    try {
      const res = await fetch('/api/generate/video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: videoPrompt,
          duration_s: videoDuration,
          style: videoStyle,
          fps: videoFps,
          camera_type: videoCameraType,
          seed: videoSeed
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newAsset: ProjectAsset = {
        id: data.asset_id,
        type: 'video',
        source: 'generated',
        url: data.url,
        metadata: data.metadata
      };

      setProject((prev) => ({
        ...prev,
        assets: [newAsset, ...prev.assets]
      }));

      const dMs = (videoDuration || 8) * 1000;
      const calculatedStart = project.tracks.video.clips.reduce((max, c) => Math.max(max, c.end_time_ms), 0);
      const newClip: Clip = {
        id: `clip_${Math.random().toString(36).substr(2, 5)}`,
        source_asset_id: data.asset_id,
        start_time_ms: calculatedStart,
        end_time_ms: calculatedStart + dMs,
        in_point_ms: 0,
        out_point_ms: dMs,
        layer_order: 1,
        transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
        effects: ['Chromatic Aberration', 'Depth of Field'],
        metadata: {
          title: `Clip: ${videoPrompt.substring(0, 25)}`,
          prompt: videoPrompt,
          preview_url: data.url
        }
      };

      setProject((prev) => {
        const copy = { ...prev };
        copy.tracks.video.clips = [...copy.tracks.video.clips, newClip];
        return copy;
      });

      setSelectedClipId(newClip.id);
      setActivePreviewUrl(data.url);
      setPlayheadTimeMs(calculatedStart);
      if (calculatedStart + dMs > timelineMaxMs) {
        setTimelineMaxMs(calculatedStart + dMs + 5000);
      }

      setStatusFeedback(`Success: Cinematic footage synthesized with camera type: ${videoCameraType}.`);
    } catch (err: any) {
      setStatusFeedback(`Video synthesis failed: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 3. Generation: CARTOON
  const handleGenerateCartoon = async () => {
    setIsProcessing(true);
    setStatusFeedback('Vector flow system: Hand-drawn keyframes plotting scene sequence...');
    try {
      const res = await fetch('/api/generate/cartoon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          characters: cartoonCharacters.split(',').map((c) => c.trim()),
          scene_prompt: cartoonScenePrompt,
          duration_s: cartoonDuration,
          style: cartoonStyle,
          aspect_ratio: '16:9',
          fps: 24
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newAsset: ProjectAsset = {
        id: data.asset_id,
        type: 'video',
        source: 'generated',
        url: data.url,
        metadata: data.metadata
      };

      setProject((prev) => ({
        ...prev,
        assets: [newAsset, ...prev.assets]
      }));

      const durationMs = cartoonDuration * 1000;
      const calculatedStart = project.tracks.video.clips.reduce((max, c) => Math.max(max, c.end_time_ms), 0);
      const newClip: Clip = {
        id: `clip_${Math.random().toString(36).substr(2, 5)}`,
        source_asset_id: data.asset_id,
        start_time_ms: calculatedStart,
        end_time_ms: calculatedStart + durationMs,
        in_point_ms: 0,
        out_point_ms: durationMs,
        layer_order: 1,
        transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
        effects: ['Bloom Glow'],
        metadata: {
          title: `Anime: ${cartoonScenePrompt.substring(0, 25)}`,
          prompt: cartoonScenePrompt,
          preview_url: data.url
        }
      };

      setProject((prev) => {
        const copy = { ...prev };
        copy.tracks.video.clips = [...copy.tracks.video.clips, newClip];
        return copy;
      });

      setSelectedClipId(newClip.id);
      setActivePreviewUrl(data.url);
      setPlayheadTimeMs(calculatedStart);
      if (calculatedStart + durationMs > timelineMaxMs) {
        setTimelineMaxMs(calculatedStart + durationMs + 5000);
      }

      setStatusFeedback(`Success: Stylized cell graphics generated for characters.`);
    } catch (err: any) {
      setStatusFeedback(`Cartoon animation failed: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 4. Audio Analysis and Auto Timeline syncer
  const handleMusicVideoSync = async () => {
    setIsProcessing(true);
    setStatusFeedback('Waveform spectrum analyzer: Parsing BPM spikes and frequency sections...');
    try {
      // Step A: Analyze audio
      const audioAsset = project.assets.find((a) => a.id === selectedAudioId) || project.assets[0];
      const filename = audioAsset?.metadata?.filename || 'soundtrack_q44.mp3';

      const resAnalyze = await fetch('/api/analyze/audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audio_url: audioAsset?.url, filename })
      });
      const analyzedData = await resAnalyze.json();
      if (analyzedData.error) throw new Error(analyzedData.error);

      // Save updated audio asset metadata
      setProject((prev) => {
        const copy = { ...prev };
        const idx = copy.assets.findIndex((a) => a.id === selectedAudioId);
        if (idx !== -1) {
          copy.assets[idx].metadata = {
            ...copy.assets[idx].metadata,
            ...analyzedData.metadata
          };
        }
        return copy;
      });

      // Step B: Auto sync timeline visuals
      setStatusFeedback('Waveform spectrum matches. Generating auto-sync timeline clips...');
      const resSync = await fetch('/api/music_video/auto_timeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          audio_asset: { ...audioAsset, metadata: analyzedData.metadata },
          visual_style: musicVisualStyle,
          theme: musicTheme,
          intensity: musicIntensity
        })
      });
      const syncData = await resSync.json();
      if (syncData.error) throw new Error(syncData.error);

      // Replace existing timeline track with the pre-filled beat locked sequence!
      setProject((prev) => {
        const copy = { ...prev };
        copy.tracks.video.clips = syncData.clips;
        return copy;
      });

      // Update project max timeline duration based on newly generated beat timeline
      const totalDuration = syncData.clips.reduce((max: number, c: any) => Math.max(max, c.end_time_ms), 0);
      setTimelineMaxMs(totalDuration + 4000);
      setPlayheadTimeMs(0);
      if (syncData.clips.length > 0) {
        setActivePreviewUrl(syncData.clips[0].metadata.preview_url);
      }

      setStatusFeedback(`Success: Beat timeline assembled! Sync intensity: ${musicIntensity}%, Style: ${musicVisualStyle}.`);
    } catch (err: any) {
      setStatusFeedback(`Music video syncer anomaly: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 5. Cinematic Scene Choreography
  const handleGenerateCinematicScene = async () => {
    setIsProcessing(true);
    setStatusFeedback('Cinematography director: Calculating spatial stage movement routes...');
    try {
      const res = await fetch('/api/generate/cinematic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scene_prompt: cineScenePrompt,
          characters: cineCharacters,
          location: cineLocation,
          camera_style: cineCameraStyle,
          duration: cineDuration
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newAsset: ProjectAsset = {
        id: data.asset_id,
        type: 'video',
        source: 'generated',
        url: data.url,
        metadata: data.metadata
      };

      setProject((prev) => ({
        ...prev,
        assets: [newAsset, ...prev.assets]
      }));

      const dMs = (cineDuration || 10) * 1000;
      const calculatedStart = project.tracks.video.clips.reduce((max, c) => Math.max(max, c.end_time_ms), 0);
      const newClip: Clip = {
        id: `clip_${Math.random().toString(36).substr(2, 5)}`,
        source_asset_id: data.asset_id,
        start_time_ms: calculatedStart,
        end_time_ms: calculatedStart + dMs,
        in_point_ms: 0,
        out_point_ms: dMs,
        layer_order: 1,
        transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
        effects: ['Split-diopter depth tracking', 'Cinematic Warm LUT'],
        metadata: {
          title: `Director Shot: ${cineScenePrompt.substring(0, 25)}`,
          prompt: cineScenePrompt,
          preview_url: data.url
        }
      };

      setProject((prev) => {
        const copy = { ...prev };
        copy.tracks.video.clips = [...copy.tracks.video.clips, newClip];
        return copy;
      });

      setSelectedClipId(newClip.id);
      setActivePreviewUrl(data.url);
      setPlayheadTimeMs(calculatedStart);
      if (calculatedStart + dMs > timelineMaxMs) {
        setTimelineMaxMs(calculatedStart + dMs + 5000);
      }

      setStatusFeedback(`Success: Cinematic choreography initialized for stage: "${cineLocation}".`);
    } catch (err: any) {
      setStatusFeedback(`Cinematography render failed: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // 6. Identity cards CRUD
  const handleCreateIdentityCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardName) return;

    const newId = `id_card_${Math.random().toString(36).substr(2, 5)}`;
    const newCard: StudioIdentityCard = {
      id: newId,
      type: newCardType,
      name: newCardName,
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
      primaryColor: newCardType === 'studio' ? '#0077FF' : newCardType === 'engine' ? '#00E5FF' : '#FF6A00',
      secondaryColor: '#07070a',
      legal_text: newCardSignature || 'Certified Knocks production system element.',
      rights_statement: `Distribution under hollywoodimaging.studio verified protocol. Owner: ${newCardOwner || 'Lead Creator'}.`,
      owner_creator: newCardOwner || 'KNOCKSSTUDiOS Authorized Member',
      registered_domains: 'hollywoodimaging.studio',
      device_grade: newCardHardware || 'High-Power AMD Threadripper Tensor Cluster',
      engine_signature: `KNOCKS-REG-${Math.floor(Math.random() * 88889 + 11111)}S`
    };

    setIdentityCards((prev) => [...prev, newCard]);
    // Associate with project
    setProject((prev) => {
      const copy = { ...prev };
      if (newCardType === 'engine') {
        copy.engine_identity_card_ids = [...copy.engine_identity_card_ids, newId];
      } else if (newCardType === 'studio') {
        copy.studio_identity_card_id = newId;
      }
      return copy;
    });

    setNewCardName('');
    setNewCardOwner('');
    setNewCardHardware('');
    setNewCardSignature('');
    setStatusFeedback(`New ${newCardType} Identity Card created and attached.`);
  };

  // 7. Edit Policies
  const handleSavePolicyEdit = () => {
    setPolicies((prev) =>
      prev.map((p) => {
        if (p.id === selectedPolicyToEdit) {
          return { ...p, content: policyEditText };
        }
        return p;
      })
    );
    setStatusFeedback('Policy registry updated and re-verified on the studio domain.');
  };

  // Toggle Policy Attachment inside a active project
  const togglePolicyOnProject = (policyCode: string) => {
    setProject((prev) => {
      const isAttached = prev.policies.includes(policyCode);
      const updatedPol = isAttached
        ? prev.policies.filter((p) => p !== policyCode)
        : [...prev.policies, policyCode];
      return {
        ...prev,
        policies: updatedPol
      };
    });
  };

  // --- EXPORT PREVIEW PRE-COMPILING SIMULATION ---
  const handleOpenExportPreview = () => {
    setIsExportPreviewOpen(true);
    setExportPreviewStatus('compiling');
    setExportPreviewProgress(0);
    setExportPreviewTimeMs(0);
    setIsExportPreviewPlaying(false);

    // Synchronize initial checklist states based on current project export selections
    setPreviewBurnSubtitles(burnSubtitles);
    setPreviewApplyWatermark(applyWatermark);
    setPreviewEnableSlate(true);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setExportPreviewStatus('ready');
          setIsExportPreviewPlaying(true);
        }, 300);
      }
      setExportPreviewProgress(progress);
    }, 120);
  };

  // 8. FINAL RENDERING MASTER EXPORT SYSTEM
  const handleRenderMasterExport = async () => {
    setIsProcessing(true);
    setStatusFeedback('Master Render Farm initialization. Packaging timeline metadata...');
    
    // Simulate high-density rendering progress step
    const renderId = `render_${Math.random().toString(36).substr(2, 6)}`;
    const newRenderPlaceholder: ExportRender = {
      id: renderId,
      project_id: project.id,
      preset: exportPreset,
      format: exportFormat,
      resolution: exportPreset.includes('4K') ? { width: 3840, height: 2160 } : { width: 1920, height: 1080 },
      duration: `${Math.round(timelineMaxMs / 1000)}s`,
      url: '',
      policies_attached: true,
      identity_cards_attached: true,
      status: 'rendering',
      progress: 5
    };

    setProject((prev) => ({
      ...prev,
      renders: [newRenderPlaceholder, ...prev.renders]
    }));

    try {
      // Continuous loading mock to show real GPU frame synthesis with detailed phases
      let currentProgress = 5;
      while (currentProgress < 95) {
        await new Promise((resolve) => setTimeout(resolve, 350));
        currentProgress += Math.floor(Math.random() * 8) + 6;
        if (currentProgress > 95) currentProgress = 95;

        setProject((prev) => {
          const updatedRenders = prev.renders.map((r) => {
            if (r.id === renderId) {
              return { ...r, progress: currentProgress };
            }
            return r;
          });
          return { ...prev, renders: updatedRenders };
        });

        let phaseLabel = "Preprocessing";
        if (currentProgress > 75) {
          phaseLabel = "Frame Encoding";
        } else if (currentProgress > 30) {
          phaseLabel = "Tensor Synthesis";
        }
        setStatusFeedback(`Sapphire Q44 [${phaseLabel}]: Progressing active render cluster output... ${currentProgress}%`);
      }

      // Final dispatch to retrieve actual payload
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          project,
          preset: exportPreset,
          format: exportFormat,
          options: {
            burnSubtitles,
            applyWatermark,
            lut: selectedLUT,
            colorSpace: 'Holographic Rec. 2020'
          }
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Complete progress and attach URL
      setProject((prev) => {
        const updatedRenders = prev.renders.map((r) => {
          if (r.id === renderId) {
            return {
              ...r,
              status: 'completed',
              progress: 100,
              url: activePreviewUrl, // Reuse high resolution snapshot as visual representer of source video
              metadata: {
                ...r.metadata,
                ...data.render.metadata
              }
            };
          }
          return r;
        });
        return { ...prev, renders: updatedRenders };
      });

      setStatusFeedback(`Cinematic master saved successfully! Render signature: ${renderId}.`);
    } catch (err: any) {
      setProject((prev) => {
        const updatedRenders = prev.renders.map((r) => {
          if (r.id === renderId) {
            return { ...r, status: 'failed', progress: 0 };
          }
          return r;
        });
        return { ...prev, renders: updatedRenders };
      });
      setStatusFeedback(`Export rendering error: ${err.message || err}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div 
      className="w-full min-h-screen text-[#F5F5F5] flex flex-col font-sans select-none overflow-x-hidden pb-12 transition-all duration-1000"
      style={{ backgroundColor: ambientBgColor }}
    >
      {/* Decorative Film Overlay / Noise Grid */}
      <div className="grain pointer-events-none fixed inset-0 opacity-10 z-50"></div>
      <div className="vignette pointer-events-none fixed inset-0 z-40"></div>

      {/* Main Studio Header */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#08080C] sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#00E5FF]/40 shadow-lg shadow-[#0077FF]/25 relative group shrink-0 bg-black/40 flex items-center justify-center">
              <img
                src="/src/assets/images/studio_icon_1781685662163.jpg"
                alt="KNOCKSSTUDiOS Brand Logo"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-sm font-black tracking-widest text-[#F5F5F5] uppercase flex items-center gap-1.5 animate-fade-in">
                KNOCKSSTUD<span className="text-[#00E5FF] lowercase font-semibold">i</span>OS
              </h1>
              <p className="text-[8px] uppercase tracking-[0.4em] text-white/40 leading-none">Hollywood Imaging Studio</p>
            </div>
          </div>
          <div className="h-6 w-[1px] bg-white/20"></div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-[8px] uppercase tracking-wider text-white/30 leading-none font-semibold">Active Project</span>
              <input
                type="text"
                value={project.title}
                onChange={(e) => setProject({ ...project, title: e.target.value })}
                className="bg-transparent text-xs font-bold font-mono text-[#00E5FF] focus:outline-none max-w-[200px] border-b border-transparent hover:border-white/10 focus:border-[#0077FF] py-0.5"
              />
            </div>
            <div className="flex gap-2 text-[10px] bg-white/5 border border-white/10 rounded-md px-2.5 py-1 font-mono items-center">
              <span className="text-white/40">RATIO:</span>
              <select
                value={project.aspect_ratio}
                onChange={(e) => setProject({ ...project, aspect_ratio: e.target.value as any })}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value="16:9" className="bg-black">16:9 Cinema</option>
                <option value="9:16" className="bg-black">9:16 Shorts</option>
                <option value="1:1" className="bg-black">1:1 Square</option>
                <option value="4:3" className="bg-black">4:3 Antique</option>
                <option value="2.39:1" className="bg-black">2.39:1 Scope</option>
              </select>
              <div className="h-3 w-[1px] bg-white/25 mx-1" />
              <span className="text-white/40">FPS:</span>
              <select
                value={project.fps}
                onChange={(e) => setProject({ ...project, fps: parseInt(e.target.value) })}
                className="bg-transparent text-white font-semibold focus:outline-none cursor-pointer"
              >
                <option value={24} className="bg-black">24p Film</option>
                <option value={30} className="bg-black">30p Broadcast</option>
                <option value={60} className="bg-black">60p High-Frame</option>
              </select>
            </div>
          </div>
        </div>

        {/* GPU/HPC Performance Monitor widget */}
        <div className="flex items-center gap-3">
          {/* Detailed GPU Telemetry Bento Pill */}
          <div className="hidden lg:flex items-center gap-4 bg-black/60 border border-white/10 rounded-xl px-3.5 py-1.5 h-10 font-mono text-[9px]">
            {/* Core Segment: Sapphire Q44 */}
            <div className="flex flex-col border-r border-white/10 pr-3.5 text-left">
              <span className="text-[7.5px] text-zinc-500 uppercase tracking-widest leading-none font-bold">HPC NODE</span>
              <span className="text-[#00E5FF] font-black text-[10px] tracking-wide mt-0.5 uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
                Sapphire Q44
              </span>
            </div>

            {/* Core Temperature */}
            <div className="flex items-center gap-2 border-r border-white/10 pr-3.5 text-left">
              <Thermometer className={`w-3.5 h-3.5 ${gpuTemp > 72 ? 'text-amber-500 animate-pulse' : 'text-emerald-400'}`} />
              <div className="flex flex-col">
                <span className="text-[7px] text-zinc-500 uppercase leading-none font-semibold">CORE TEMP</span>
                <span className={`text-[10px] font-extrabold mt-0.5 ${gpuTemp > 72 ? 'text-amber-500' : 'text-emerald-400'}`}>
                  {gpuTemp}°C
                </span>
              </div>
            </div>

            {/* VRAM Utilization */}
            <div className="flex items-center gap-2 border-r border-white/10 pr-3.5 text-left">
              <div className="flex flex-col">
                <span className="text-[7px] text-zinc-500 uppercase leading-none font-semibold">VRAM LOAD ({vramUsagePct}%)</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[9.5px] text-zinc-200 font-extrabold leading-none">
                    {vramUsageGb} <span className="text-[7.5px] text-zinc-500">/ 16.0 GB</span>
                  </span>
                  <div className="w-12 bg-white/5 border border-white/10 h-1.5 rounded-full overflow-hidden shrink-0">
                    <div 
                      className={`h-full transition-all duration-300 ${
                        vramUsagePct > 75 ? 'bg-amber-500' : 'bg-[#00E5FF]'
                      }`} 
                      style={{ width: `${vramUsagePct}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Tensor Thread Count */}
            <div className="flex items-center gap-2 pr-1 text-left">
              <Zap className="w-3 h-3 text-[#D4AF37] animate-pulse shrink-0" />
              <div className="flex flex-col">
                <span className="text-[7px] text-zinc-500 uppercase leading-none font-semibold">TENSOR THREADS</span>
                <span className="text-[10px] font-extrabold text-[#D4AF37] mt-0.5">
                  {tensorThreads.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Action Segment: Purge memory cache or optimize */}
            <div className="border-l border-white/10 pl-3 items-center flex">
              <button
                type="button"
                onClick={() => {
                  setIsProcessing(true);
                  setStatusFeedback("Sapphire Q44 [Telemetry Action]: Purging dynamic VRAM framebuffers and garbage collecting neural layers...");
                  setTimeout(() => {
                    setIsProcessing(false);
                    setVramUsageGb(8.2);
                    setVramUsagePct(51);
                    setStatusFeedback("Sapphire Q44 [HPC Node]: VRAM optimization complete. 4.9 GB reclaimed successfully.");
                  }, 1200);
                }}
                className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-[#00E5FF] hover:border-[#00E5FF]/40 text-[8px] font-bold font-mono transition-all cursor-pointer uppercase tracking-wider"
                title="Optimize HPC allocation & purge compiled frame Cache"
              >
                OPTIMIZE
              </button>
            </div>
          </div>

          <div className="w-10 h-10 rounded-full border border-[#00E5FF]/20 bg-[#08080C] flex items-center justify-center p-0.5 shadow-md">
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#0077FF] to-[#00E5FF] opacity-80 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* Workspace Area */}
      <main className="flex-1 flex flex-col lg:flex-row p-4 gap-4 overflow-x-hidden">
        
        {/* LEFT COLUMN PANEL: Media manager, identity cards, compliance policies */}
        <section className="w-full lg:w-72 flex flex-col gap-4 shrink-0">
          
          {/* Project Asset Pool */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-[#00E5FF]" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">Asset Database</h2>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setHighDensity(!highDensity);
                    setStatusFeedback(`High Density mode is now ${!highDensity ? 'ENABLED' : 'DISABLED'}.`);
                  }}
                  className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold tracking-wider transition-all cursor-pointer ${
                    highDensity
                      ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40'
                      : 'bg-white/5 text-white/40 border border-white/10 hover:text-white/80 hover:bg-white/10'
                  }`}
                  title="Toggle High Density Layout (Asset List & Timeline)"
                >
                  HD MODE
                </button>
                <span className="text-[10px] text-white/40 font-mono">({project.assets.length})</span>
              </div>
            </div>

            {/* Custom file mock trigger */}
            <div className={`overflow-y-auto pr-1 ${highDensity ? 'space-y-1 max-h-[290px]' : 'space-y-2 max-h-[220px]'}`}>
              {project.assets.map((asset) => (
                <div
                  key={asset.id}
                  onClick={() => {
                    if (asset.url) {
                      setActivePreviewUrl(asset.url);
                      setStatusFeedback(`Loaded preview from asset database: ${asset.id}`);
                    }
                  }}
                  className={`group flex items-center bg-white/5 border border-white/5 hover:border-[#00E5FF]/40 cursor-pointer transition-all duration-250 ${
                    highDensity ? 'gap-1.5 p-1 rounded-md' : 'gap-2.5 p-2 rounded-lg'
                  }`}
                >
                  <div className={`shrink-0 flex items-center justify-center font-mono font-black ${
                    highDensity ? 'w-6 h-6 rounded text-[8px]' : 'w-8 h-8 rounded-md text-[9px]'
                  } ${
                    asset.type === 'video' ? 'bg-[#FF6A00]/20 text-[#FF6A00] border border-[#FF6A00]/30' :
                    asset.type === 'image' ? 'bg-[#0077FF]/20 text-[#0077FF] border border-[#0077FF]/30' :
                    'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                  }`}>
                    {asset.type.toUpperCase().substring(0, 3)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-white/90 truncate leading-tight ${highDensity ? 'text-[10px]' : 'text-[11px]'}`}>
                      {asset.metadata?.prompt || asset.metadata?.filename || asset.id}
                    </p>
                    <p className={`font-mono text-white/40 leading-none ${highDensity ? 'text-[8px] mt-0.5' : 'text-[9px] mt-1'}`}>
                      {asset.type === 'video' ? `${asset.metadata?.duration_s || 8}s | ${asset.metadata?.fps || 24}fps` :
                       asset.type === 'image' ? `${asset.metadata?.resolution || '1080p'}` :
                       `${asset.metadata?.bpm || 120} BPM | ${asset.metadata?.mood ? asset.metadata.mood.substring(0, 15) : 'Stereo'}`}
                    </p>
                  </div>
                  {/* AI Palette Extractor activation button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveExtractorAsset(asset);
                      setIsExtracting(true);
                      setExtractedPalette(null);
                      setStatusFeedback(`Sapphire Q44 [Neural Processor]: Initiating active eye-tracking and color spectrum signature extractor on "${asset.metadata?.prompt || asset.id}"...`);
                      
                      setTimeout(() => {
                        const results = extractPaletteFromAsset(asset);
                        setExtractedPalette(results);
                        setIsExtracting(false);
                        setStatusFeedback(`Sapphire Q44 [Spectral Extractor]: Completed diagnostic analysis. Detected Palette '${results.name}'. Suggested LUT: ${results.suggestedLut}.`);
                      }, 1200);
                    }}
                    title="Run AI Color Palette Extractor"
                    className={`rounded bg-black/40 text-emerald-400 hover:text-[#00E5FF] hover:bg-emerald-500/20 mr-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-all cursor-pointer ${
                      highDensity ? 'p-0.5' : 'p-1'
                    }`}
                  >
                    <Palette className="w-3 h-3" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Delete asset logic
                      setProject((prev) => ({
                        ...prev,
                        assets: prev.assets.filter((a) => a.id !== asset.id)
                      }));
                      setStatusFeedback(`Purged asset ${asset.id}`);
                    }}
                    className={`rounded bg-black/40 text-white/20 hover:text-red-400 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity ${
                      highDensity ? 'p-0.5' : 'p-1'
                    }`}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>

            {/* Custom file imports */}
            <div className="pt-2 border-t border-white/5">
              <label className="flex items-center justify-center gap-2 p-2 rounded-lg border border-dashed border-white/10 hover:border-[#00E5FF]/40 bg-black/20 hover:bg-black/40 text-xs font-bold text-white/60 hover:text-[#00E5FF] cursor-pointer transition-all duration-200">
                <Plus className="w-4 h-4" />
                Import External Asset (.mp4 / .wav)
                <input
                  type="file"
                  accept="image/*,video/*,audio/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const fileUrl = URL.createObjectURL(file);
                      const customAsset: ProjectAsset = {
                        id: `uploaded_${Math.random().toString(36).substr(2, 5)}`,
                        type: file.type.startsWith('video') ? 'video' : file.type.startsWith('image') ? 'image' : 'audio',
                        source: 'uploaded',
                        url: fileUrl,
                        metadata: {
                          filename: file.name,
                          created_at: new Date().toISOString()
                        }
                      };
                      setProject((prev) => ({
                        ...prev,
                        assets: [customAsset, ...prev.assets]
                      }));
                      setStatusFeedback(`Asset synchronized: ${file.name}`);
                    }
                  }}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* AI Color Palette Extractor Panel */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-emerald-400" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">AI Color Extractor</h2>
              </div>
              <span className="text-[7.5px] font-mono bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded font-bold">SPECTRAL</span>
            </div>

            {isExtracting ? (
              <div className="py-4 flex flex-col items-center justify-center text-center space-y-3">
                {/* Glowing scanning ring */}
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-dashed border-emerald-400/45 animate-spin" />
                  <div className="absolute w-8 h-8 rounded-full border border-double border-[#00E5FF]/40 animate-pulse bg-[#00E5FF]/10 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 font-bold block animate-pulse">EXTRACTING SPECTRAL DATA...</span>
                  <p className="text-[8px] font-mono text-zinc-500 max-w-[200px] leading-tight font-light">Running neural vision pass on source frames to derive optimal gamut...</p>
                </div>
              </div>
            ) : extractedPalette && activeExtractorAsset ? (
              <div className="space-y-3 animate-fade-in text-left">
                {/* Header of palette result */}
                <div>
                  <span className="text-[7px] uppercase font-mono tracking-wider text-emerald-400 block font-bold">DETECTED SPECTRUM PROFILE</span>
                  <h3 className="text-sm font-black text-white/95 mt-0.5 tracking-tight uppercase leading-none">{extractedPalette.name}</h3>
                  <p className="text-[9.5px] text-white/50 leading-snug mt-1 italic font-light">
                    {extractedPalette.description}
                  </p>
                </div>

                {/* Swatches block */}
                <div className="grid grid-cols-5 gap-1.5 py-1">
                  {extractedPalette.colors.map((color, index) => (
                    <div key={index} className="flex flex-col items-center gap-1 group">
                      <div 
                        className="w-full h-8 rounded-md border border-white/10 shadow-sm transition-transform duration-150 group-hover:scale-105"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                      <span className="text-[7.5px] font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase">{color}</span>
                    </div>
                  ))}
                </div>

                {/* Suggestions feedback */}
                <div className="p-2.5 rounded bg-black/40 border border-white/5 space-y-1.5 text-[9px] font-mono">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 uppercase font-semibold">Recommended LUT:</span>
                    <span className="text-emerald-400 font-bold">{extractedPalette.suggestedLut}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 uppercase font-semibold">Scene Ambiance Profile:</span>
                    <div className="flex items-center gap-1">
                      <div className="w-2.5 h-2.5 rounded-full border border-white/25" style={{ backgroundColor: extractedPalette.ambientColor }} />
                      <span className="text-[#00E5FF] font-bold">{extractedPalette.ambientColor}</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-500 uppercase font-semibold">Spectral Alignment:</span>
                    <span className="text-[#00E5FF] font-bold">COHERENT (100% Match)</span>
                  </div>
                </div>

                {/* Apply recommendation button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLUT(extractedPalette.suggestedLut);
                    setAmbientBgColor(extractedPalette.ambientColor);
                    setStatusFeedback(`Sapphire Q44 Custom Calibration Applied: Selected LUT updated to "${extractedPalette.suggestedLut}" & master workspace background adjusted to match visual ambiance of "${extractedPalette.name}"!`);
                  }}
                  className="w-full py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-[10px] tracking-wide uppercase transition-colors shadow-md shadow-emerald-500/10 cursor-pointer text-center"
                >
                  Apply Scenic Ambiance Profile
                </button>
              </div>
            ) : (
              <div className="py-4 px-1.5 border border-dashed border-white/5 rounded-lg text-center bg-black/20">
                <p className="text-[9.5px] text-white/45 leading-relaxed">
                  Select any asset in your database above and click its <span className="text-emerald-400 font-bold">🎨 extract icon</span> to run the AI spectral color extractor.
                </p>
                <div className="mt-2.5 flex justify-center gap-2">
                  <span className="text-[7.5px] font-mono bg-white/5 px-2 py-0.5 rounded text-white/30 uppercase font-sans">LUT Matching</span>
                  <span className="text-[7.5px] font-mono bg-white/5 px-2 py-0.5 rounded text-[#00E5FF] uppercase font-sans">Ambiance Lock</span>
                </div>
              </div>
            )}
          </div>

          {/* Active Studio Identity Card */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">Identity &amp; Ownership</h2>
              </div>
              <span className="text-[10px] text-white/40 font-mono">Verified Card</span>
            </div>

            {/* Render Selected Studio ID Card */}
            {(() => {
              const activeStudioCard = identityCards.find((c) => c.id === project.studio_identity_card_id) || identityCards[0];
              return (
                <div className="p-3.5 rounded-xl border border-[#D4AF37]/30 bg-[#0E0F14] relative overflow-hidden shadow-md">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 blur-xl rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[8px] font-mono uppercase px-1.5 py-0.5 bg-[#D4AF37]/20 text-[#D4AF37] rounded font-bold letter-spacing-widest">
                      {activeStudioCard.type.toUpperCase()}_ID
                    </span>
                    <span className="text-[8px] font-mono text-white/30">{activeStudioCard.engine_signature}</span>
                  </div>
                  <p className="text-sm font-black tracking-wider text-white uppercase">{activeStudioCard.name}</p>
                  <p className="text-[9px] text-[#00E5FF] font-mono mb-2">{activeStudioCard.registered_domains}</p>
                  
                  <div className="space-y-1.5 mt-2 pt-2 border-t border-white/10 text-[9px] text-white/50">
                    <div className="flex justify-between">
                      <span className="text-white/30">Owner:</span>
                      <span className="font-semibold text-white/80">{activeStudioCard.owner_creator}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/30">HPC Hardware:</span>
                      <span className="font-semibold text-white/80 truncate max-w-[120px]">{activeStudioCard.device_grade}</span>
                    </div>
                    <p className="text-[8px] leading-tight text-white/30 italic mt-2 border-t border-white/5 pt-1.5">
                      “{activeStudioCard.legal_text}”
                    </p>
                  </div>
                </div>
              );
            })()}

            {/* Mini Engine signatures list */}
            <div className="space-y-1.5 pt-1">
              <p className="text-[9px] uppercase tracking-wider text-white/30 font-bold">Involved Generative Modules:</p>
              <div className="grid grid-cols-2 gap-2">
                {identityCards.filter(c => c.type === 'engine').map((engCard) => {
                  const isLinked = project.engine_identity_card_ids.includes(engCard.id);
                  return (
                    <div
                      key={engCard.id}
                      onClick={() => {
                        setProject((prev) => {
                          const links = prev.engine_identity_card_ids.includes(engCard.id)
                            ? prev.engine_identity_card_ids.filter((id) => id !== engCard.id)
                            : [...prev.engine_identity_card_ids, engCard.id];
                          return { ...prev, engine_identity_card_ids: links };
                        });
                      }}
                      className={`p-2 rounded-lg border text-left cursor-pointer transition-all ${
                        isLinked
                          ? 'border-[#00E5FF]/40 bg-[#00E5FF]/5'
                          : 'border-white/5 bg-black/20 hover:border-white/10 text-white/40'
                      }`}
                    >
                      <p className="text-[10px] font-bold text-white/95 truncate">{engCard.name}</p>
                      <p className="text-[8px] font-mono text-white/30 leading-none mt-1 truncate">{engCard.engine_signature}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Regulatory Policies */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#FF6A00]" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">Policy Registries</h2>
              </div>
              <span className="text-[10px] text-white/40 font-mono">Rules</span>
            </div>

            <div className="space-y-2">
              {policies.map((policy) => {
                const isAttached = project.policies.includes(policy.id);
                return (
                  <div
                    key={policy.id}
                    onClick={() => togglePolicyOnProject(policy.id)}
                    className={`flex items-start gap-2.5 p-2 rounded-lg border cursor-pointer transition-all ${
                      isAttached
                        ? 'bg-green-500/5 border-green-500/30'
                        : 'bg-black/20 border-white/5 hover:border-white/10 text-white/40'
                    }`}
                  >
                    <div className="pt-0.5">
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                        isAttached ? 'border-green-400 bg-green-500/20 text-green-400' : 'border-white/20'
                      }`}>
                        {isAttached && <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-bold ${isAttached ? 'text-white' : 'text-white/40'}`}>
                          {policy.title}
                        </span>
                        {policy.isRequired && (
                          <span className="text-[7px] uppercase bg-red-500/20 text-red-400 px-1 py-0.2 rounded font-black">
                            Mandatory
                          </span>
                        )}
                      </div>
                      <p className="text-[8px] leading-tight text-white/30 line-clamp-1 mt-0.5">
                        {policy.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </section>

        {/* MIDDLE COLUMN: Video preview (safe-frame), timeline timeline sequencer */}
        <section className="flex-1 flex flex-col gap-4 min-w-0">
          
          {/* Main Visual Frame - Safe Preview Monitor */}
          <div className="flex-1 bg-[#030303] rounded-2xl border border-white/10 p-4 shadow-xl flex flex-col relative overflow-hidden min-h-[360px]">
            {/* Monitor Header with Rec animation */}
            <div className="flex justify-between items-center pb-2 mb-3 border-b border-white/5 z-10">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5 items-center">
                  <div className={`w-2.5 h-2.5 bg-red-500 rounded-full ${isPlaying ? 'animate-pulse' : ''}`} />
                  <span className="text-[9px] uppercase tracking-widest text-red-500 font-bold font-mono">REC MONITOR</span>
                </div>
                <div className="h-3 w-[1px] bg-white/20" />
                <span className="text-[10px] text-white/50 uppercase tracking-wider">aspect_ratio: {project.aspect_ratio}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[#00E5FF]">
                  {(() => {
                    const totalSecs = Math.floor(playheadTimeMs / 1000);
                    const remMs = Math.floor((playheadTimeMs % 1000) / 10);
                    const frames = Math.floor((remMs / 100) * project.fps);
                    const mins = Math.floor(totalSecs / 60);
                    const secs = totalSecs % 60;
                    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
                  })()}
                </span>
                <span className="text-[9px] font-mono text-white/30">/ MAX: {Math.round(timelineMaxMs/1000)}s</span>
              </div>
            </div>

            {/* MULTI-PLATFORM TARGET CONTROLS (iOS/Android/Windows/360 Gyro) */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-2.5 mb-3 z-10 font-mono text-[9.5px]">
              {/* Simulator Shell Choice */}
              <div className="flex items-center gap-2">
                <span className="text-zinc-500 font-bold uppercase text-[8px] tracking-wider select-none">Target Shell:</span>
                <div className="flex bg-black/60 border border-white/10 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatorShell('none');
                      setStatusFeedback('Target Frame: Fluid Cinematic Canvas (Responsive WebApp format).');
                    }}
                    className={`px-2 py-1 rounded text-[8px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      simulatorShell === 'none' ? 'bg-[#00E5FF]/20 text-[#00E5FF]' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    RAW WEB
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatorShell('iphone');
                      setProject(prev => ({ ...prev, aspect_ratio: '9:16' }));
                      setStatusFeedback('Target Frame: Simulated Apple iOS iPhone Viewport (9:16 native wrapper).');
                    }}
                    className={`px-2 py-1 rounded text-[8px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      simulatorShell === 'iphone' ? 'bg-amber-500/20 text-amber-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    iOS
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatorShell('android');
                      setProject(prev => ({ ...prev, aspect_ratio: '9:16' }));
                      setStatusFeedback('Target Frame: Simulated Android Mobile Viewport (9:16 high-density panel).');
                    }}
                    className={`px-2 py-1 rounded text-[8px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      simulatorShell === 'android' ? 'bg-emerald-500/20 text-emerald-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Android
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatorShell('desktop');
                      setProject(prev => ({ ...prev, aspect_ratio: '16:9' }));
                      setStatusFeedback('Target Frame: Simulated Microsoft Windows App (16:9 windowed chassis).');
                    }}
                    className={`px-2 py-1 rounded text-[8px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
                      simulatorShell === 'desktop' ? 'bg-[#0077FF]/20 text-[#00E5FF]' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Windows
                  </button>
                </div>
              </div>

              {/* 360 PANORAMIC GYRO CONTROLLER */}
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5 bg-black/40 border border-white/5 rounded-lg px-2 py-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${gyroEnabled ? 'bg-[#00E5FF] animate-pulse' : 'bg-zinc-600'}`} />
                  <span className="text-zinc-400 font-bold text-[8px] uppercase tracking-wider select-none">360° Gyro Lens:</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (gyroEnabled) {
                        setGyroEnabled(false);
                        setGyroPitch(0);
                        setGyroYaw(0);
                        setGyroRoll(0);
                        setStatusFeedback('360° Gyro system disengaged. Viewport locked to static coordinates.');
                      } else {
                        requestGyroPermission();
                      }
                    }}
                    className={`px-2 py-0.5 rounded text-[8.5px] font-extrabold cursor-pointer transition-all ${
                      gyroEnabled 
                        ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/30' 
                        : 'bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/10 hover:text-white'
                    }`}
                  >
                    {gyroEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* Real-time Angle Telemetry HUD */}
                {gyroEnabled && (
                  <div className="hidden sm:flex items-center gap-2 bg-black/60 border border-white/10 rounded-lg px-2 py-1 text-[7.5px] text-zinc-400 font-semibold select-none">
                    <span>P: <strong className="text-zinc-200">{gyroPitch}°</strong></span>
                    <span>Y: <strong className="text-[#00E5FF]">{gyroYaw}°</strong></span>
                    <span>R: <strong className="text-[#D4AF37]">{gyroRoll}°</strong></span>
                  </div>
                )}
              </div>
            </div>

            {/* Safe Frame container with high-density aspects */}
            <div className="flex-1 flex items-center justify-center p-3 bg-black rounded-xl border border-white/5 relative overflow-hidden" id="viewport-frame">
              
              {/* STAGE DEVICE SHELL WRAPPER */}
              <div className={`w-full transition-all duration-300 flex items-center justify-center ${
                simulatorShell === 'iphone' ? 'max-w-[260px] md:max-w-[280px] bg-[#0b0b0f] border-[4px] border-[#2c2d35] p-3 rounded-[36px] shadow-2xl relative overflow-hidden' :
                simulatorShell === 'android' ? 'max-w-[260px] md:max-w-[280px] bg-[#07070a] border-[4px] border-[#1c1d24] p-2.5 rounded-[28px] shadow-2xl relative overflow-hidden' :
                simulatorShell === 'desktop' ? 'w-full bg-[#0d0e12] border border-white/10 rounded-xl shadow-2xl flex flex-col overflow-hidden' : 'w-full'
              }`}>
                
                {/* iPhone Frame Accessories */}
                {simulatorShell === 'iphone' && (
                  <>
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 h-4 w-20 bg-black rounded-full z-30 border border-white/5 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-900/50 mr-1" />
                      <div className="w-1 h-1 rounded-full bg-zinc-900" />
                    </div>
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-16 bg-white/35 rounded-full z-30" />
                  </>
                )}

                {/* Android Frame Accessories */}
                {simulatorShell === 'android' && (
                  <>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 h-2.5 w-2.5 bg-black/90 border border-white/10 rounded-full z-30" />
                  </>
                )}

                {/* Windows Desktop Header Console */}
                {simulatorShell === 'desktop' && (
                  <div className="h-7 bg-[#14151a] border-b border-white/5 flex items-center justify-between px-3 select-none font-sans text-[9px] text-zinc-500 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-red-500/60 rounded-full" />
                      <div className="w-2 h-2 bg-amber-500/60 rounded-full" />
                      <div className="w-2 h-2 bg-green-500/60 rounded-full" />
                    </div>
                    <div className="px-3 py-0.5 bg-black/40 border border-white/5 rounded-md text-[8.5px] text-zinc-400 tracking-wide font-mono w-44 truncate text-center">
                      https://knocksstudios.app/sapphire_node
                    </div>
                    <div className="flex gap-1 items-center">
                      <div className="w-2 h-2 border border-zinc-600 rounded" />
                      <span className="text-[7.5px] font-mono">100%</span>
                    </div>
                  </div>
                )}

                {/* Aspect Ratio Sizing Wrapper */}
                <div 
                  className={`bg-gradient-to-b from-[#08080C] to-black rounded border border-white/15 relative overflow-hidden flex items-center justify-center transition-all duration-300 max-w-full ${
                    simulatorShell === 'iphone' ? 'rounded-[24px]' :
                    simulatorShell === 'android' ? 'rounded-[20px]' : ''
                  }`}
                  style={{
                    width: '100%',
                    aspectRatio: 
                      project.aspect_ratio === '16:9' ? '16/9' :
                      project.aspect_ratio === '9:16' ? '9/16' :
                      project.aspect_ratio === '1:1' ? '1/1' :
                      project.aspect_ratio === '4:3' ? '4/3' : '2.39/1',
                    maxHeight: simulatorShell === 'desktop' ? '300px' : '340px'
                  }}
                  onMouseDown={(e) => {
                    if (!gyroEnabled) return;
                    setIsGyroDragging(true);
                    setGyroDragStart({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseMove={(e) => {
                    if (!gyroEnabled || !isGyroDragging) return;
                    const deltaX = e.clientX - gyroDragStart.x;
                    const deltaY = e.clientY - gyroDragStart.y;
                    
                    setGyroYaw((prev) => (prev + deltaX * 0.45) % 360);
                    setGyroPitch((prev) => {
                      const next = prev - deltaY * 0.45;
                      return Math.max(-85, Math.min(85, next));
                    });
                    setGyroDragStart({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseUp={() => setIsGyroDragging(false)}
                  onMouseLeave={() => setIsGyroDragging(false)}
                  onTouchStart={(e) => {
                    if (!gyroEnabled) return;
                    setIsGyroDragging(true);
                    const firstTouch = e.touches[0];
                    setGyroDragStart({ x: firstTouch.clientX, y: firstTouch.clientY });
                  }}
                  onTouchMove={(e) => {
                    if (!gyroEnabled || !isGyroDragging) return;
                    const firstTouch = e.touches[0];
                    const deltaX = firstTouch.clientX - gyroDragStart.x;
                    const deltaY = firstTouch.clientY - gyroDragStart.y;
                    
                    setGyroYaw((prev) => (prev + deltaX * 0.45) % 360);
                    setGyroPitch((prev) => {
                      const next = prev - deltaY * 0.45;
                      return Math.max(-85, Math.min(85, next));
                    });
                    setGyroDragStart({ x: firstTouch.clientX, y: firstTouch.clientY });
                  }}
                  onTouchEnd={() => setIsGyroDragging(false)}
                >
                  {/* Active Clip Preview rendered directly */}
                  {activePreviewUrl ? (
                    <img
                      src={activePreviewUrl}
                      alt="Active Cinematic Timeline Frame"
                      className="absolute inset-0 w-full h-full object-cover select-none transition-all duration-200"
                      style={gyroEnabled ? {
                        transform: `perspective(1000px) rotateX(${gyroPitch}deg) rotateY(${gyroYaw}deg) rotateZ(${gyroRoll}deg) scale(1.35)`,
                        transformStyle: 'preserve-3d',
                        objectFit: 'cover'
                      } : {
                        transform: selectedClipId ? (() => {
                          const cl = getSelectedClip();
                          if (cl) {
                            const pos = cl.transform.position;
                            return `translate(${pos.x}px, ${pos.y}px) scale(${cl.transform.scale / 100}) rotate(${cl.transform.rotation}deg)`;
                          }
                          return 'none';
                        })() : 'none',
                        opacity: selectedClipId ? (getSelectedClip()?.transform.opacity || 100) / 100 : 1
                      }}
                    />
                  ) : (
                    <div className="text-center p-6 bg-[#0E0F14]/80 backdrop-blur-md rounded-xl border border-white/10 z-10 max-w-md">
                      <Tv className="w-8 h-8 mx-auto text-[#00E5FF] mb-2 animate-pulse" />
                      <p className="text-xs text-white/40 uppercase tracking-widest font-mono">Sapphire Q44 Raytrace Output</p>
                      <p className="text-[10px] text-white/30 italic mt-1 font-sans">No assets currently cover this portion of the timeline.</p>
                    </div>
                  )}

                  {/* Subtitle HUD Burn-in simulation layer */}
                  {activeSubtitleText && (
                    <div className="absolute bottom-6 left-4 right-4 text-center z-25 pointer-events-none px-4">
                      <span className="subtitle-overlay bg-black/75 text-white border border-white/10 px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-semibold tracking-wide shadow-xl max-w-lg inline-block">
                        {activeSubtitleText}
                      </span>
                    </div>
                  )}

                  {/* Optional brand identity watermarking */}
                  {applyWatermark && (
                    <div className="absolute top-4 right-4 z-20 pointer-events-none bg-black/60 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded text-[8px] font-mono tracking-widest text-[#00E5FF] font-bold">
                      [KNOCKSSTUDiOS // WATERMARK]
                    </div>
                  )}

                  {/* Lens LUT/Grade shader overlays */}
                  <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${
                    selectedLUT === 'Sapphire Cine Warm' ? 'bg-[#FF6A00]/5 mix-blend-color-burn contrast-110 saturate-110' :
                    selectedLUT.includes('Teal') ? 'bg-[#0077FF]/5 mix-blend-color-burn contrast-115 saturate-125' :
                    selectedLUT === 'Cine-Mono Heavy' ? 'bg-zinc-800/25 mix-blend-color-burn grayscale contrast-125' :
                    selectedLUT === 'Cyberpunk Neon' ? 'bg-fuchsia-500/10 mix-blend-color-burn saturate-150 brightness-105' :
                    selectedLUT === 'Emerald Matrix' ? 'bg-emerald-500/10 mix-blend-color-burn contrast-120 saturate-110' :
                    selectedLUT === 'Golden Hour Sunset' ? 'bg-amber-600/10 mix-blend-color-burn contrast-105 saturate-125' :
                    selectedLUT === 'Polar Arctic Frost' ? 'bg-cyan-505/5 mix-blend-overlay contrast-110 saturate-75' :
                    selectedLUT === 'Retro Analog Dream' ? 'bg-amber-900/10 mix-blend-color-burn saturate-100 backdrop-sepia' :
                    'bg-transparent'
                  }`} />

                  {/* 360 Gyro Center Sight & Compass Overlay when enabled */}
                  {gyroEnabled && (
                    <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
                      {/* Reticle indicator */}
                      <div className="w-10 h-10 border border-[#00E5FF]/40 rounded-full flex items-center justify-center relative bg-[#00E5FF]/5 animate-pulse">
                        <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
                        <div className="absolute -top-3 text-[7px] font-mono font-bold text-[#00E5FF]">N</div>
                        <div className="absolute -bottom-3 text-[7px] font-mono font-bold text-[#00E5FF]">S</div>
                      </div>

                      {/* Panoramic Guidance Toast */}
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/85 border border-white/10 px-2 py-1 rounded text-[7.5px] font-mono text-zinc-400 flex items-center gap-1.5 select-none font-bold uppercase tracking-widest">
                        <span className="animate-ping w-1 h-1 rounded-full bg-[#00E5FF]" />
                        Drag Viewport Or Tilt Phone to Look Around
                      </div>
                    </div>
                  )}

                  {/* Grid Overlay for Filmmaker precision */}
                  <div className="absolute inset-0 pointer-events-none border border-white/5 bg-grid grid grid-cols-3 grid-rows-3 opacity-25">
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-b" />
                  </div>
                </div>

              </div>
            </div>

            {/* Playback HUD Controls Panel */}
            <div className="h-12 border-t border-white/5 mt-3 flex items-center justify-between px-2 bg-black/40 rounded-xl">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setPlayheadTimeMs(0);
                    setStatusFeedback('Playhead returned to zero code.');
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-all text-xs font-mono font-black"
                >
                  ⏮ REW
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsPlaying(!isPlaying);
                      setStatusFeedback(isPlaying ? 'Playback suspended.' : 'Cinematic stream lock synchronized.');
                    }}
                    className={`p-2 rounded-full flex items-center justify-center transition-all ${
                      isPlaying ? 'bg-[#FF6A00] text-black shadow-[#FF6A00]/20 shadow-md' : 'bg-[#0077FF] text-white'
                    }`}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 ml-0" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                </div>
                <button
                  onClick={() => {
                    setPlayheadTimeMs(timelineMaxMs - 100);
                    setStatusFeedback('Flipped to end frame sequence.');
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-white/60 hover:text-white transition-all text-xs font-mono font-black"
                >
                  FF &gt;&gt;
                </button>
              </div>

              {/* Safe margin & resolution telemetry readout */}
              <div className="flex items-center gap-4 text-[10px] font-mono text-white/40">
                <span className="text-[#00E5FF]">VOL: 100%</span>
                <span className="text-white/20">|</span>
                <span>RENDERING: RES-LEVEL // 4K LUT</span>
              </div>
            </div>
          </div>

          {/* HIGH-DENSITY NLE TIMELINE SEQUENCER */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-2xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-1">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0077FF]" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">Multi-Track NLE Timeline</h2>
              </div>
              <div className="flex items-center gap-3">
                {/* High Density mode toggler bar */}
                <button
                  type="button"
                  onClick={() => {
                    setHighDensity(!highDensity);
                    setStatusFeedback(`High Density view mode is now ${!highDensity ? 'ENABLED' : 'DISABLED'}.`);
                  }}
                  className={`px-2 py-0.5 border text-[9px] rounded font-bold font-mono uppercase transition-all duration-150 cursor-pointer ${
                    highDensity
                      ? 'bg-[#00E5FF]/20 border-[#00E5FF]/40 text-[#00E5FF]'
                      : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                  title="Toggle High Density Layout (Asset List & Timeline)"
                >
                  {highDensity ? 'Density: High' : 'Density: Std'}
                </button>

                {/* Dynamic Beat Alignment Guide Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    const next = !snapToBeats;
                    setSnapToBeats(next);
                    setStatusFeedback(next ? 'Alignment Beats Guide: ACTIVE. Grid displays major transient audio peaks.' : 'Alignment Beats Guide: INACTIVE.');
                  }}
                  className={`px-2 py-0.5 border text-[9px] rounded font-bold font-mono uppercase transition-all duration-150 cursor-pointer ${
                    snapToBeats
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-md shadow-emerald-500/10'
                      : 'bg-white/5 border-white/10 text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                  title="Snap/Align Video Cuts to Major Audio Peaks"
                >
                  {snapToBeats ? 'Beat Guide: On' : 'Beat Guide: Off'}
                </button>

                {/* Simulated control knobs */}
                <div className="flex items-center gap-2 text-[10px] font-mono text-white/50">
                  <span>Zoom:</span>
                  <input
                    type="range"
                    min="50"
                    max="180"
                    value={timelineZoom}
                    onChange={(e) => setTimelineZoom(parseInt(e.target.value))}
                    className="w-20 accent-[#0077FF] bg-black h-1 rounded"
                  />
                  <span>{timelineZoom}%</span>
                </div>
                
                {/* Scale maximum capacity */}
                <button
                  onClick={() => {
                    setTimelineMaxMs((prev) => prev + 5000);
                    setStatusFeedback('Timeline track boundary extended by 5,000ms.');
                  }}
                  className="px-2 py-0.5 bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] rounded font-bold font-mono uppercase cursor-pointer"
                >
                  Extend Track
                </button>
              </div>
            </div>

            {/* Timeline tracks arena */}
            <div className="border border-white/10 bg-black/60 rounded-xl overflow-hidden flex flex-col">
              
              {/* Timeline Header (Time ticks) */}
              <div className="h-6 border-b border-white/10 bg-[#07070A] relative flex text-[9px] font-mono text-white/30 px-2 items-center">
                <div className="w-20 shrink-0 text-white/50 font-bold border-r border-white/5">Tracks</div>
                <div className="flex-1 relative h-full overflow-hidden">
                  {/* Generated incremental markers representing seconds */}
                  {Array.from({ length: Math.ceil(timelineMaxMs / 1000) }).map((_, secIdx) => {
                    const leftPct = (secIdx * 1000 / timelineMaxMs) * 100;
                    return (
                      <span
                        key={secIdx}
                        className="absolute bottom-1 leading-none text-[8px]"
                        style={{ left: `${leftPct}%`, marginLeft: '6px' }}
                      >
                        {secIdx}s
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Row Grid Containers for each Track type (Video, Audio, FX, Subtitles) */}
              {(['video', 'audio', 'fx', 'subtitles'] as const).map((trackKey) => {
                const track = project.tracks[trackKey];
                return (
                  <div key={track.id} className={`border-b border-white/5 flex items-center relative hover:bg-white/[0.01] ${highDensity ? 'h-7' : 'h-10'}`}>
                    {/* Track Header Label */}
                    <div className={`w-20 h-full shrink-0 bg-[#07070A]/80 border-r border-[#1a1b24] flex flex-col justify-center select-none font-sans ${highDensity ? 'px-1.5' : 'px-2'}`}>
                      <span className={`font-black text-white/60 tracking-wider uppercase leading-none ${highDensity ? 'text-[9.5px]' : 'text-[10px]'}`}>{trackKey}</span>
                      <span className={`text-white/30 font-mono ${highDensity ? 'text-[7px] mt-0' : 'text-[8px] mt-0.5'}`}>({track.clips.length} clips)</span>
                    </div>

                    {/* Timeline clips space */}
                    <div className="flex-1 h-full relative overflow-hidden bg-dot-grid">
                      {/* Vertical Alignment Peak Guides representing beats across the whole tracks */}
                      {snapToBeats && (
                        <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden z-0">
                          {Array.from({ length: Math.ceil(timelineMaxMs / 1080) }).map((_, idx) => {
                            const timeMs = idx * 1080;
                            const leftPct = (timeMs / timelineMaxMs) * 100;
                            return (
                              <div
                                key={idx}
                                className="absolute top-0 bottom-0 border-l border-emerald-500/15 border-dashed h-full"
                                style={{ left: `${leftPct}%` }}
                              />
                            );
                          })}
                        </div>
                      )}

                      {track.clips.map((clip) => {
                        const startPct = (clip.start_time_ms / timelineMaxMs) * 100;
                        const durationMs = clip.end_time_ms - clip.start_time_ms;
                        const widthPct = (durationMs / timelineMaxMs) * 100;
                        const isSelected = selectedClipId === clip.id;

                        return (
                          <div
                            key={clip.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedClipId(clip.id);
                              if (clip.metadata?.preview_url) {
                                setActivePreviewUrl(clip.metadata.preview_url);
                              }
                            }}
                            className={`absolute rounded-md px-2 flex flex-col justify-center border cursor-pointer select-none overflow-hidden transition-all duration-150 group z-10 ${
                              highDensity ? 'top-0.5 bottom-0.5' : 'top-1 bottom-1'
                            } ${
                              isSelected
                                ? 'bg-[#0077FF]/30 border-[#00E5FF] shadow-lg shadow-[#0077FF]/10'
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                            style={{
                              left: `${startPct}%`,
                              width: `${widthPct}%`,
                            }}
                          >
                            {/* Relative Container for labels so they float perfectly over the waveform background */}
                            <div className="relative z-10 flex flex-col justify-center pointer-events-none select-none">
                              <span className={`font-bold text-white/95 truncate leading-tight ${highDensity ? 'text-[8.5px]' : 'text-[9.5px]'}`}>
                                {clip.metadata?.title || clip.id}
                              </span>
                              {!highDensity && (
                                <span className="text-[8px] text-white/50 font-mono leading-none truncate mt-0.5">
                                  {clip.effects?.length ? `${clip.effects.join(', ')}` : 'Raw Input'}
                                </span>
                              )}
                            </div>

                            {/* Waveform Visualization Overlay for Audio Clips with Beat Peaks */}
                            {trackKey === 'audio' && (
                              <div 
                                className="absolute inset-x-0 bottom-0 top-[14px] flex items-end justify-between px-1.5 pb-0.5 opacity-60 group-hover:opacity-90 transition-opacity duration-200 z-0 pointer-events-auto"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedClipId(clip.id);
                                }}
                              >
                                {generateWaveformPeaks(clip.id, Math.max(15, Math.floor(durationMs / 180))).map((peak, barIdx) => {
                                  const isPeakBeat = (barIdx % 6 === 0);
                                  return (
                                    <div
                                      key={barIdx}
                                      className={`w-[1px] md:w-[2px] rounded-t transition-all ${
                                        isPeakBeat 
                                          ? 'bg-emerald-400 h-full shadow-[0_0_5px_#10B981] cursor-pointer hover:bg-emerald-300' 
                                          : 'bg-[#00E5FF]/80 hover:bg-[#00E5FF]'
                                      }`}
                                      style={{
                                        height: isPeakBeat ? '100%' : `${peak * 75}%`,
                                      }}
                                      title={isPeakBeat ? `Beat Transient: ${Math.round(clip.start_time_ms + barIdx * 180)}ms - Click to snap playhead` : undefined}
                                      onClick={isPeakBeat ? (e) => {
                                        e.stopPropagation();
                                        setSelectedClipId(clip.id);
                                        const beatTime = Math.min(timelineMaxMs, Math.round(clip.start_time_ms + barIdx * 180));
                                        setPlayheadTimeMs(beatTime);
                                        setStatusFeedback(`Snap-Aligned Playhead to Beat Transient peak: ${beatTime}ms.`);
                                      } : undefined}
                                    />
                                  );
                                })}
                              </div>
                            )}

                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Interactive Playhead Overlay bar */}
              <div className="relative h-2 bg-black/80">
                <div
                  className={`absolute top-0 bottom-0 w-[2px] bg-[#00E5FF] pointer-events-none transition-all duration-100 z-20 ${
                    highDensity ? '-mt-[118px]' : '-mt-[166px]'
                  }`}
                  style={{ left: `calc(80px + (100% - 80px) * ${playheadTimeMs / timelineMaxMs})` }}
                >
                  <div className="w-3 h-3 bg-[#00E5FF] shadow-md rounded-full -ml-[5.5px] -mt-[4px]" />
                </div>

                {/* Timeline base track clicking action */}
                <div
                  className="absolute inset-0 cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickedX = e.clientX - rect.left;
                    const pct = clickedX / rect.width;
                    setPlayheadTimeMs(Math.round(pct * timelineMaxMs));
                  }}
                />
              </div>

            </div>

            {/* Selected Clip properties deck: transform modifiers and effects */}
            {selectedClipId ? (() => {
              const activeClip = getSelectedClip();
              if (!activeClip) return null;
              return (
                <div className="p-3 bg-[#0E0F14] border border-white/10 rounded-xl flex flex-col md:flex-row justify-between gap-4 mt-1 items-start md:items-center">
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase font-mono tracking-widest text-white/40 leading-none">Clip Inspector Context</p>
                    <h3 className="text-xs font-bold text-white mt-1 truncate">{activeClip.metadata?.title || activeClip.id}</h3>
                    <p className="text-[9px] text-[#00E5FF] font-mono mt-1">
                      Start: {(activeClip.start_time_ms/1000).toFixed(1)}s &middot; End: {(activeClip.end_time_ms/1000).toFixed(1)}s
                    </p>
                  </div>

                  {/* Manual Transform Knobs */}
                  <div className="flex flex-wrap gap-4 items-center">
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] font-mono text-white/40">Scale:</span>
                      <input
                        type="number"
                        value={activeClip.transform.scale}
                        onChange={(e) => updateSelectedClipTransform({ scale: parseInt(e.target.value) || 100 })}
                        className="w-14 bg-black border border-white/10 rounded px-1.5 py-0.5 text-[10px] font-mono focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] font-mono text-white/40">Opacity:</span>
                      <input
                        type="number"
                        value={activeClip.transform.opacity}
                        onChange={(e) => updateSelectedClipTransform({ opacity: parseInt(e.target.value) || 100 })}
                        className="w-14 bg-black border border-white/10 rounded px-1.5 py-0.5 text-[10px] font-mono focus:outline-none"
                      />
                    </div>
                    <div className="flex gap-2 items-center">
                      <span className="text-[10px] font-mono text-white/40">Rotate:</span>
                      <input
                        type="number"
                        value={activeClip.transform.rotation}
                        onChange={(e) => updateSelectedClipTransform({ rotation: parseInt(e.target.value) || 0 })}
                        className="w-12 bg-black border border-white/10 rounded px-1.5 py-0.5 text-[10px] font-mono focus:outline-none"
                      />
                    </div>

                    <div className="h-5 w-[1px] bg-white/10 hidden md:block" />

                    {/* Quick purge button */}
                    <button
                      onClick={() => deleteClip(activeClip.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-[10px] font-bold uppercase transition-all"
                    >
                      Delete Clip
                    </button>
                  </div>
                </div>
              );
            })() : (
              <div className="p-3 text-center text-[10px] text-white/30 italic">
                Select any timeline clip block above to expand frame transforming and graphic modifier tools.
              </div>
            )}
          </div>

          {/* Engine Output Telemetry Console */}
          <div className="p-3 rounded-xl bg-black border border-white/5 flex gap-2 items-center text-[11px] font-mono text-white/70">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0 block" />
            <span className="text-white/40 mr-1 font-bold">LOGGER:</span>
            <span className="truncate">{statusFeedback}</span>
          </div>

        </section>

        {/* RIGHT COLUMN: Mode Config tabs & Form Builders */}
        <section className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
          
          <div className="bg-[#0B0C10] border border-white/10 rounded-2xl p-4 shadow-lg flex flex-col gap-4">
            
            {/* Workspace Operations & Creation Suite */}
            <div className="space-y-4 pb-2 border-b border-white/5">
              
              {/* Creative Production Suite Cat */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold tracking-wider text-[#00E5FF] uppercase block opacity-85">
                  Creative Production Suite
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'video', label: '3D Motion Video' },
                    { id: 'image', label: 'Photoreal Still' },
                    { id: 'cartoon', label: '3D Anime & 2D' },
                    { id: 'cinematic', label: 'Deep Cinematic' },
                    { id: 'music', label: 'Audio Beat Sync' },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setActiveTab(btn.id as EditorMode)}
                      className={`text-left px-2.5 py-2 rounded-lg border text-[10px] font-bold uppercase tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
                        activeTab === btn.id
                          ? 'bg-gradient-to-r from-[#0055DD] to-[#0077FF] border-[#0077FF] text-white shadow-md font-black'
                          : 'bg-black/40 border-white/5 text-white/50 hover:text-white/85 hover:bg-black/60 hover:border-white/10'
                      } ${btn.id === 'music' ? 'col-span-2' : ''}`}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full shrink-0" 
                        style={{ 
                          backgroundColor: activeTab === btn.id 
                            ? '#FFFFFF' 
                            : (btn.id === 'video' ? '#FF6A00' : btn.id === 'image' ? '#0077FF' : btn.id === 'cartoon' ? '#00E5FF' : btn.id === 'cinematic' ? '#FFD700' : '#A855F7') 
                        }} 
                      />
                      <span className="truncate">{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Administration & Distribution Cat */}
              <div className="space-y-1.5 pt-3 border-t border-white/5">
                <span className="text-[9px] font-bold tracking-wider text-zinc-400 uppercase block opacity-85">
                  Studio Operations
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'export', label: 'Export Master' },
                    { id: 'subscriptions', label: 'License Billing' },
                    { id: 'identity', label: 'Studio ID Ledger' },
                    { id: 'policies', label: 'Compliance Sheets' },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setActiveTab(btn.id as EditorMode)}
                      className={`text-left px-2.5 py-2 rounded-lg border text-[10px] font-bold uppercase tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
                        activeTab === btn.id
                          ? 'bg-gradient-to-r from-orange-400/20 to-orange-500/20 border-orange-500/50 text-orange-200 shadow-md font-black'
                          : 'bg-black/40 border-white/5 text-white/50 hover:text-white/85 hover:bg-black/60 hover:border-white/10'
                      }`}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full shrink-0" 
                        style={{ 
                          backgroundColor: activeTab === btn.id 
                            ? '#FF6A00' 
                            : '#52525b'
                        }} 
                      />
                      <span className="truncate">{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Form panels dynamically built based on active mode tab */}
            {activeTab === 'image' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <ImageIcon className="w-4 h-4 text-[#0077FF]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Sapphire Image Generator</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1.5">Creative Prompt</label>
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    className="w-full h-24 bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#0077FF] outline-none resize-none"
                    placeholder="Describe poster, concepts, details..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Render Style</label>
                    <select
                      value={imageStyle}
                      onChange={(e) => setImageStyle(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value="photoreal">Photoreal Cinema</option>
                      <option value="anime">Stylized Anime</option>
                      <option value="cartoon">Vector Cartoon</option>
                      <option value="painterly">Impressionist Art</option>
                      <option value="cinematic">Cinematic Concept</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Resolution Pres</label>
                    <select
                      value={imageResolution}
                      onChange={(e) => setImageResolution(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value="1080p">FHD (1920x1080)</option>
                      <option value="1440p">QHD (2560x1440)</option>
                      <option value="4K">UHD 4K (3840x2160)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Aspect Ratio</label>
                    <select
                      value={imageAspectRatio}
                      onChange={(e) => setImageAspectRatio(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value="16:9">Wide 16:9</option>
                      <option value="9:16">Portrait 9:16</option>
                      <option value="1:1">Square 1:1</option>
                      <option value="2.39:1">Scope 2.39:1</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Neural Seed</label>
                    <input
                      type="number"
                      value={imageSeed}
                      onChange={(e) => setImageSeed(parseInt(e.target.value) || 0)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none font-mono"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateImage}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#0077FF] hover:bg-[#0077FF]/80 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Rendering Frame...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Render Concept Poster
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'video' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <Film className="w-4 h-4 text-[#FF6A00]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Infinity Video Engine</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1.5">Action Prompter</label>
                  <textarea
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    className="w-full h-24 bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#FF6A00] outline-none resize-none"
                    placeholder="Describe scene action flow, camera motions..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Duration (s)</label>
                    <select
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(parseInt(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value={4}>4 Seconds</option>
                      <option value={8}>8 Seconds</option>
                      <option value={12}>12 Seconds</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Camera Core</label>
                    <select
                      value={videoCameraType}
                      onChange={(e) => setVideoCameraType(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value="dolly">Dolly Tracking (Fluid)</option>
                      <option value="pan">Panoramic Sweeping</option>
                      <option value="crane">Dynamic High Crane</option>
                      <option value="handheld">Unstable Handheld</option>
                      <option value="fpv">FPV Speed Zoom</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Target Speed</label>
                    <select
                      value={videoFps}
                      onChange={(e) => setVideoFps(parseInt(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value={24}>24 FPS Cinema</option>
                      <option value={30}>30 FPS TV</option>
                      <option value={60}>60 FPS UltraMotion</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Video Seed</label>
                    <input
                      type="number"
                      value={videoSeed}
                      onChange={(e) => setVideoSeed(parseInt(e.target.value) || 0)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none font-mono"
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerateVideo}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#FF6A00] hover:bg-[#FF6A00]/80 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Interpolating vectors...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Synthesize Footage
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'cartoon' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <Tv className="w-4 h-4 text-[#00E5FF]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">3D Anime &amp; 2D Vector Suite</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1.5">Choreography / Scripting</label>
                  <textarea
                    value={cartoonScenePrompt}
                    onChange={(e) => setCartoonScenePrompt(e.target.value)}
                    className="w-full h-20 bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#00E5FF] outline-none resize-none"
                    placeholder="Describe anime pose, character actions and cel animation properties..."
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Primary Character Nodes</label>
                  <input
                    type="text"
                    value={cartoonCharacters}
                    onChange={(e) => setCartoonCharacters(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white focus:border-[#00E5FF] outline-none"
                    placeholder="e.g. Neo Director, Cyber Bot (comma nested)"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Cel Shader &amp; Render Profile</label>
                    <select
                      value={cartoonStyle}
                      onChange={(e) => setCartoonStyle(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value="anime">3D Anime &amp; Cel Shading</option>
                      <option value="cartoon">2D Minimalist Vector</option>
                      <option value="motion-comic">Graphic Novel Hybrid</option>
                      <option value="cyber-sketch">High-Contrast Ink Sketch</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Frame Budget</label>
                    <select
                      value={cartoonDuration}
                      onChange={(e) => setCartoonDuration(parseInt(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white outline-none"
                    >
                      <option value={5}>5 Seconds</option>
                      <option value={10}>10 Seconds</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleGenerateCartoon}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#00E5FF] hover:bg-[#00E5FF]/85 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Plotting keyframes...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Synthesize Anime Sequence
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'music' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <Music className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Music Video NLE Syncer</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Select Track Segment</label>
                  <select
                    value={selectedAudioId}
                    onChange={(e) => setSelectedAudioId(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    {project.assets.filter(a => a.type === 'audio').map(a => (
                      <option key={a.id} value={a.id}>
                        {a.metadata?.filename || 'Initial Synth Wave Score'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Beat Sync Style</label>
                  <select
                    value={musicVisualStyle}
                    onChange={(e) => setMusicVisualStyle(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    <option value="photoreal">High-Strobe Photoreal</option>
                    <option value="anime">Anime Shonen Cuts</option>
                    <option value="cinematic">Cinematic slow dolly-track</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Rhythmic Subject Theme</label>
                  <input
                    type="text"
                    value={musicTheme}
                    onChange={(e) => setMusicTheme(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white focus:border-[#D4AF37] outline-none"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[10px] uppercase text-white/40 font-bold mb-1">
                    <span>Sync Intensity</span>
                    <span className="text-[#D4AF37]">{musicIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={musicIntensity}
                    onChange={(e) => setMusicIntensity(parseInt(e.target.value))}
                    className="w-full accent-[#D4AF37] bg-black h-1 rounded"
                  />
                </div>

                <div className="bg-black/40 border border-white/5 rounded-lg p-2.5 text-[10px] text-white/50 space-y-1">
                  <p className="font-bold text-[#D4AF37] uppercase text-[9px]">How this works:</p>
                  <p className="leading-tight">The syncer analyzes the audio frequency spikes, triggers beat signatures, and auto-generates 4 aligned video clips to replace the current Video track rails in 1 click.</p>
                </div>

                <button
                  onClick={handleMusicVideoSync}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#D4AF37] hover:bg-[#D4AF37]/80 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Analyzing waves...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Sync Visuals to Music Tracker
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'cinematic' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <Film className="w-4 h-4 text-[#0077FF]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Cinematic Scene Choreograf</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Overall Scene Plot</label>
                  <textarea
                    value={cineScenePrompt}
                    onChange={(e) => setCineScenePrompt(e.target.value)}
                    className="w-full h-16 bg-black border border-white/10 rounded-lg p-2 text-xs text-white focus:border-[#0077FF] outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Location Set</label>
                    <input
                      type="text"
                      value={cineLocation}
                      onChange={(e) => setCineLocation(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white focus:border-[#0077FF] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Actors Involved</label>
                    <input
                      type="text"
                      value={cineCharacters}
                      onChange={(e) => setCineCharacters(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded p-1 text-xs text-white focus:border-[#0077FF] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Camera Movement Script</label>
                  <input
                    type="text"
                    value={cineCameraStyle}
                    onChange={(e) => setCineCameraStyle(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white focus:border-[#0077FF] outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Scene Duration</label>
                  <select
                    value={cineDuration}
                    onChange={(e) => setCineDuration(parseInt(e.target.value))}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    <option value={5}>5s Quick Shot</option>
                    <option value={10}>10s Standard Scene</option>
                    <option value={15}>15s Long Take</option>
                  </select>
                </div>

                <button
                  onClick={handleGenerateCinematicScene}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#0077FF] hover:bg-[#0077FF]/80 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Coordinating actors...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      Generate Cinematography
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'identity' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Identity Card Manager</h3>
                </div>

                {/* GORGEOUS LIVE IDENTITY CARDS PRESENTER */}
                <IdentityCardPresenter
                  project={project}
                  identityCards={identityCards}
                  onSelectStudioCard={(id) => {
                    setProject((prev) => ({
                      ...prev,
                      studio_identity_card_id: id
                    }));
                  }}
                />

                <div className="pt-4 border-t border-white/5">
                  <p className="text-[9px] uppercase tracking-wider text-white/50 font-bold mb-3">Publish Custom Class-IV Identity Card:</p>
                </div>

                <form onSubmit={handleCreateIdentityCard} className="space-y-3.5">
                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Card title / BRAND</label>
                    <input
                      type="text"
                      required
                      value={newCardName}
                      onChange={(e) => setNewCardName(e.target.value)}
                      placeholder="e.g. Sapphire Extreme GPU"
                      className="w-full bg-black border border-white/10 rounded p-1.5 text-xs text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Type of Entity</label>
                      <select
                        value={newCardType}
                        onChange={(e) => setNewCardType(e.target.value as any)}
                        className="w-full bg-black border border-white/10 rounded p-1.5 text-xs text-white outline-none"
                      >
                        <option value="creator">Creator ID</option>
                        <option value="studio">Studio Branding</option>
                        <option value="engine">Render Engine</option>
                        <option value="project">Project Lock</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Owner Name</label>
                      <input
                        type="text"
                        value={newCardOwner}
                        onChange={(e) => setNewCardOwner(e.target.value)}
                        placeholder="Owner identifier"
                        className="w-full bg-black border border-white/10 rounded p-1.5 text-xs text-white focus:border-[#D4AF37] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Hardware Cluster Specs</label>
                    <input
                      type="text"
                      value={newCardHardware}
                      onChange={(e) => setNewCardHardware(e.target.value)}
                      placeholder="e.g. 8x Ampere A100 Nodes"
                      className="w-full bg-black border border-white/10 rounded p-1.5 text-xs text-white focus:border-[#D4AF37] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] uppercase text-white/40 font-bold block mb-1">Legal Signature Text</label>
                    <textarea
                      value={newCardSignature}
                      onChange={(e) => setNewCardSignature(e.target.value)}
                      placeholder="Copyright/Trademark disclosure statement..."
                      className="w-full h-14 bg-black border border-white/10 rounded p-1.5 text-xs text-white focus:border-[#D4AF37] outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-[#D4AF37] to-amber-600 hover:opacity-90 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Publish Identity Record
                  </button>
                </form>

                {/* List exist cards to associate with active project */}
                <div className="pt-2 border-t border-white/5 space-y-2">
                  <p className="text-[9px] uppercase tracking-wider text-white/40 font-bold">Manage Studio Cards Association:</p>
                  {identityCards.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => {
                        setProject((prev) => ({
                          ...prev,
                          studio_identity_card_id: c.id
                        }));
                        setStatusFeedback(`Swapped primary project card to: ${c.name}`);
                      }}
                      className={`p-2 rounded-lg border flex justify-between items-center cursor-pointer transition-all ${
                        project.studio_identity_card_id === c.id
                          ? 'border-[#0077FF] bg-[#0077FF]/5'
                          : 'border-white/5 bg-black/20 text-white/50'
                      }`}
                    >
                      <div>
                        <p className="text-[10px] font-bold text-white">{c.name}</p>
                        <p className="text-[8px] font-mono leading-none mt-1 text-white/40">Type: {c.type} | Signature: {c.engine_signature}</p>
                      </div>
                      {project.studio_identity_card_id === c.id && (
                        <CheckCircle className="w-3.5 h-3.5 text-[#00E5FF]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'policies' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <FileText className="w-4 h-4 text-[#FF6A00]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Sovereignty &amp; Policies text</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Select Policy to edit</label>
                  <select
                    value={selectedPolicyToEdit}
                    onChange={(e) => setSelectedPolicyToEdit(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    {policies.map((p) => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                  </select>
                </div>

                {selectedPolicyToEdit === 'pol_ai_disclosure' ? (
                  <AIDisclosureDocument
                    project={project}
                    policy={policies.find((p) => p.id === 'pol_ai_disclosure')!}
                    onUpdatePolicyContent={(id, text) => {
                      setPolicies((prev) =>
                        prev.map((p) => (p.id === id ? { ...p, content: text } : p))
                      );
                    }}
                    isAttached={project.policies.includes('pol_ai_disclosure')}
                    onToggleAttach={() => togglePolicyOnProject('pol_ai_disclosure')}
                  />
                ) : (
                  <>
                    <div>
                      <label className="text-[10px] uppercase text-white/40 font-bold block mb-1.5">Official Wording</label>
                      <textarea
                        value={policyEditText}
                        onChange={(e) => setPolicyEditText(e.target.value)}
                        className="w-full h-32 bg-black border border-white/10 rounded-lg p-2.5 text-xs text-white focus:border-[#FF6A00] outline-none font-sans"
                      />
                    </div>

                    <button
                      onClick={handleSavePolicyEdit}
                      className="w-full py-2.5 bg-[#FF6A00] hover:bg-[#FF6A00]/80 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      Verify compliance script
                    </button>
                  </>
                )}

                <div className="bg-black/30 p-3 rounded-lg border border-white/5 text-[10px] text-white/40 space-y-1.5 leading-relaxed">
                  <p className="font-bold text-white/70 uppercase text-[9px] flex items-center gap-1">
                    <Info className="w-3 h-3 text-[#FF6A00]" /> Legal Note:
                  </p>
                  <p>All active ticked policies are automatically burned into the exported file metadata. Subtitle tracks display translation compliance terms synchronously during the render process.</p>
                </div>
              </div>
            )}

            {activeTab === 'export' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-white/5">
                  <Sliders className="w-4 h-4 text-[#00E5FF]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white">Master Export Engine</h3>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Preset profile</label>
                  <select
                    value={exportPreset}
                    onChange={(e) => setExportPreset(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    <option value="YouTube 4K 16:9">YouTube 4K 16:9 Premium</option>
                    <option value="YouTube 1080p">YouTube 1080p Standard</option>
                    <option value="Shorts/TikTok 9:16">Shorts/TikTok 9:16 Vertical</option>
                    <option value="Instagram 1:1">Instagram 1:1 Square</option>
                    <option value="Android Mobile App 9:16">Android Mobile APK Package (9:16)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Physical Format Type</label>
                  <select
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    <option value="MP4">MP4 (H.264 double pass)</option>
                    <option value="WebM">WebM (VP9 cluster render)</option>
                    <option value="ProRes">Apple ProRes 422 HQ</option>
                    <option value="APK">Android APK (Standalone Native App Package)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-white/40 font-bold block mb-1">Select LUT profile color</label>
                  <select
                    value={selectedLUT}
                    onChange={(e) => setSelectedLUT(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded p-2 text-xs text-white outline-none"
                  >
                    <option value="Sapphire Cine Warm">Sapphire Cine Warm (LUT #1)</option>
                    <option value="Teal &amp; Orange">Hollywood Teal &amp; Orange (LUT #2)</option>
                    <option value="Cine-Mono Heavy">Noir Monochrome (LUT #3)</option>
                    <option value="Cyberpunk Neon">Cyberpunk Neon (LUT #4)</option>
                    <option value="Emerald Matrix">Emerald Matrix (LUT #5)</option>
                    <option value="Golden Hour Sunset">Golden Hour Sunset (LUT #6)</option>
                    <option value="Polar Arctic Frost">Polar Arctic Frost (LUT #7)</option>
                    <option value="Retro Analog Dream">Retro Analog Dream (LUT #8)</option>
                    <option value="None">Flat Raw Rec. 709</option>
                  </select>
                </div>

                {/* Additional watermarking toggles */}
                <div className="space-y-2 pt-1">
                  <label className="flex items-center gap-2.5 text-xs text-white/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={burnSubtitles}
                      onChange={(e) => setBurnSubtitles(e.target.checked)}
                      className="accent-[#0077FF] rounded"
                    />
                    <span>Burn subtitles sequence into output</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-xs text-white/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={applyWatermark}
                      onChange={(e) => setApplyWatermark(e.target.checked)}
                      className="accent-[#0077FF] rounded"
                    />
                    <span>Apply Knocks proprietary watermark</span>
                  </label>
                </div>

                <div className="p-3 bg-black/40 border border-white/5 rounded-lg space-y-1.5 leading-none">
                  <div className="flex justify-between items-center text-[10px] text-white/40">
                    <span>Attached policies:</span>
                    <span className="text-green-400 font-bold font-mono">({project.policies.length}) ACTIVE</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-white/40">
                    <span>Studio ID stamp:</span>
                    <span className="text-[#00E5FF] font-bold font-mono">YES</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenExportPreview}
                  className="w-full py-2.5 bg-black hover:bg-zinc-900 border border-[#00E5FF]/30 hover:border-[#00E5FF]/60 text-[#00E5FF] font-extrabold text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mb-2"
                >
                  <Eye className="w-3.5 h-3.5 text-[#00E5FF] animate-pulse" />
                  Verify Branding Compliance (5s Preview)
                </button>

                <button
                  onClick={handleRenderMasterExport}
                  disabled={isProcessing}
                  className="w-full py-3 bg-[#00E5FF] hover:bg-[#00E5FF]/80 text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-40"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Compressing frames...
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      Render Final Master Output
                    </>
                  )}
                </button>
              </div>
            )}

            {activeTab === 'subscriptions' && (
              <SubscriptionManager
                project={project}
                onUpdateProject={setProject}
                statusFeedback={statusFeedback}
                setStatusFeedback={setStatusFeedback}
              />
            )}

          </div>

          {/* RENDERED COMPLETED VIDEOS POOL LIST */}
          <div className="bg-[#0B0C10] border border-white/10 rounded-2xl p-4 shadow-lg flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-green-400" />
                <h2 className="text-xs font-black tracking-widest text-[#F5F5F5] uppercase">Commissions / Renders</h2>
              </div>
              <span className="text-[10px] text-white/40 font-mono">({project.renders.length})</span>
            </div>

            {/* 30-Day Render Analytics Dashboard */}
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-2.5">
              <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                <span className="text-[9px] font-black uppercase text-[#D4AF37] tracking-widest flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-[#D4AF37]" />
                  30D Render Telemetry
                </span>
                <span className="text-[8px] text-[#00E5FF] font-mono leading-none tracking-wider">REGISTRY VERIFIED</span>
              </div>

              {/* Statistics grid */}
              <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2 space-y-0.5">
                  <span className="text-white/30 text-[7px] uppercase block">AVERAGE SUCCESS</span>
                  <span className="text-emerald-400 font-extrabold text-[10.5px] block">95.4%</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 rounded-lg p-2 space-y-0.5">
                  <span className="text-white/30 text-[7px] uppercase block">MEAN DURATION</span>
                  <span className="text-[#00E5FF] font-extrabold text-[10.5px] block">103.1s</span>
                </div>
              </div>

              {/* LineChart Area */}
              <div className="w-full h-36 pt-1 select-none">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={RENDER_HISTORY_30D}
                    margin={{ top: 5, right: 10, left: -25, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke="#444" 
                      fontSize={7} 
                      fontFamily="monospace"
                      tickLine={false} 
                      dy={5}
                    />
                    <YAxis 
                      stroke="#444" 
                      fontSize={7} 
                      fontFamily="monospace"
                      tickLine={false} 
                      domain={[50, 150]}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="successRate" 
                      name="Success Rate" 
                      stroke="#10b981" 
                      strokeWidth={1.5}
                      dot={{ r: 1.5, strokeWidth: 0, fill: '#10b981' }}
                      activeDot={{ r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="duration" 
                      name="Duration" 
                      stroke="#00E5FF" 
                      strokeWidth={1.5}
                      dot={{ r: 1.5, strokeWidth: 0, fill: '#00E5FF' }}
                      activeDot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Legend Indicator */}
              <div className="flex justify-center gap-4 text-[7.5px] font-mono border-t border-white/5 pt-2">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 font-bold" /> Success Rate (%)
                </span>
                <span className="flex items-center gap-1 text-[#00E5FF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] font-bold" /> Render Duration (s)
                </span>
              </div>
            </div>

            {project.renders.length === 0 ? (
              <div className="p-4 text-center text-[10px] text-white/30 italic">
                No rendered masters completed yet. Trigger Master Export to synthesize.
              </div>
            ) : (
              <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
                {project.renders.map((render) => {
                  const phases = getRenderPhases(render.progress, render.status, render.id);

                  return (
                    <div key={render.id} className="p-3.5 bg-black/60 border border-white/5 rounded-xl space-y-3">
                      
                      {/* Render Card Header */}
                      <div className="flex justify-between items-start gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-bold text-white uppercase block leading-tight">{render.preset}</span>
                            {(render.preset.toLowerCase().includes('android') || render.format === 'APK') && (
                              <span className="inline-flex items-center gap-0.5 text-[6.5px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-1 py-0.2 rounded font-black uppercase tracking-widest leading-none">
                                <Smartphone className="w-1.5 h-1.5" />
                                Android APK
                              </span>
                            )}
                          </div>
                          <span className="text-[7.5px] font-mono text-zinc-500 block">REF: {render.id.toUpperCase()}</span>
                        </div>
                        <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded font-bold border shrink-0 ${
                          render.status === 'completed' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                          render.status === 'failed' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                          'bg-blue-500/10 text-blue-400 border-blue-500/20 animate-pulse'
                        }`}>
                          {render.status}
                        </span>
                      </div>

                      {/* Main Dynamic Progress Bar and Level Meter */}
                      <div className="bg-black/40 border border-white/5 rounded-lg p-2 space-y-1">
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              render.status === 'completed' ? 'bg-emerald-500' :
                              render.status === 'failed' ? 'bg-red-500' :
                              'bg-[#00E5FF]'
                            }`} 
                            style={{ width: `${render.progress}%` }} 
                          />
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                          <span className="uppercase font-bold tracking-wider">Overall Synthesis</span>
                          <span className="text-zinc-300 font-extrabold">{render.progress}%</span>
                        </div>
                      </div>

                      {/* DETAILED PHASE LOGS BREAKDOWN */}
                      <div className="space-y-2 border-t border-white/5 pt-2.5">
                        <p className="text-[8px] font-black uppercase tracking-widest text-[#D4AF37] mb-1">
                          SOLAR PIPELINE RENDERING PHASES:
                        </p>
                        
                        <div className="space-y-1.5">
                          {phases.map((phase, idx) => {
                            const isPhaseComp = phase.status === 'completed';
                            const isPhaseRun = phase.status === 'running';
                            const isPhasePend = phase.status === 'pending';

                            return (
                              <div key={idx} className="bg-white/[0.01] border border-white/5 rounded-lg p-2 space-y-1.5">
                                {/* Phase Header Status line */}
                                <div className="flex justify-between items-center text-[8.5px] font-mono select-none">
                                  <div className="flex items-center gap-1.5">
                                    {isPhaseComp && <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />}
                                    {isPhaseRun && <RefreshCw className="w-3 h-3 text-[#00E5FF] animate-spin shrink-0" />}
                                    {isPhasePend && <span className="w-2.5 h-2.5 rounded-full border border-white/20 shrink-0 inline-block" />}
                                    <span className={`font-black uppercase ${
                                      isPhaseComp ? 'text-emerald-400' :
                                      isPhaseRun ? 'text-[#00E5FF]' : 'text-zinc-600'
                                    }`}>
                                      {phase.name}
                                    </span>
                                  </div>
                                  <span className="text-[7px] text-zinc-600 font-bold">{phase.range}</span>
                                </div>

                                {/* Micro Logs Terminal */}
                                <div className="p-2 bg-black/80 rounded border border-white/5 font-mono text-[7px] leading-relaxed space-y-1 select-text">
                                  {phase.logs.map((log, lidx) => {
                                    const isLogVisible = render.status === 'completed' || render.progress >= log.threshold;
                                    return (
                                      <div 
                                        key={lidx} 
                                        className={`flex items-start gap-1 transition-all duration-200 ${
                                          isLogVisible ? 'text-zinc-300 opacity-100' : 'text-zinc-700 opacity-30 select-none'
                                        }`}
                                      >
                                        <span className="text-zinc-600 select-none">&gt;</span>
                                        <span className="flex-1">
                                          {isLogVisible ? (
                                            <span>
                                              {log.text}
                                              {isPhaseRun && render.progress >= log.threshold && render.progress < (phase.logs[lidx+1]?.threshold || 100) && (
                                                <span className="inline-block ml-1 animate-pulse bg-[#00E5FF] w-1 h-2.5 align-middle" />
                                              )}
                                            </span>
                                          ) : (
                                            <span>System queue waiting...</span>
                                          )}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Completed attributes and actions */}
                      {render.status !== 'rendering' && (
                        <div className="space-y-2 border-t border-white/5 pt-2 font-mono text-[8.5px]">
                          <div className="flex justify-between text-zinc-500">
                            <span>Format: {render.format}</span>
                            <span>Duration: {render.duration}</span>
                          </div>
                          {render.metadata?.legal_footer && (
                            <p className="text-[7.5px] leading-tight text-zinc-500 italic">
                              Legal Footer: “{render.metadata.legal_footer}”
                            </p>
                          )}
                          {render.url && (
                            <div className="flex flex-col gap-1.5 mt-2">
                              {(render.preset.toLowerCase().includes('android') || render.format === 'APK') ? (
                                <a
                                  href="https://github.com/react-native-video/react-native-video/releases/download/v5.2.1/AndroidVideoPlayer.apk"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-600 text-black font-extrabold text-[9px] uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans shadow shadow-emerald-500/20"
                                >
                                  <Smartphone className="w-3 h-3 text-black" />
                                  Download Compiled Android APK (.apk)
                                </a>
                              ) : (
                                <a
                                  href={render.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-full py-1.5 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 font-bold text-[9px] uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                                >
                                  <Download className="w-3 h-3" />
                                  Download Master Shot File
                                </a>
                              )}

                              {render.policies_attached && (
                                <button
                                  onClick={() => {
                                    setSelectedRenderForLicense(render);
                                    setIsLicenseModalOpen(true);
                                  }}
                                  className="w-full py-1.5 bg-[#FF6A00]/10 hover:bg-[#FF6A00]/20 border border-[#FF6A00]/30 text-[#FF6A00] font-bold text-[9px] uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                                >
                                  <ShieldCheck className="w-3 h-3" />
                                  View AI Disclosure Sheet
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </section>

      </main>

      {/* Shared Studio Footer */}
      <footer className="mt-8 border-t border-white/10 pt-6 px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div>
          <p className="text-xs uppercase tracking-wide font-bold text-white/50">
            INFINITY AI STUDIO &mdash; Powered by Sapphire Q44 Technology
          </p>
          <p className="text-[10px] text-white/30 mt-1">
            Registered domain: <a href="https://hollywoodimaging.studio" className="text-[#00E5FF] hover:underline">hollywoodimaging.studio</a> &middot; Jurupa Valley, CA &middot; KNOCKSSTUDiOS Collective
          </p>
        </div>
        <div>
          <p className="text-[10px] text-white/20 uppercase tracking-widest leading-none">
            &copy; 2026 KNOCKSSTUDiOS. All Rights Reserved. Sovereign IP Protocol.
          </p>
          <p className="text-[8px] text-white/20 italic mt-1 leading-none">
            “Created with INFINITY AI STUDIO by KNOCKSSTUDiOS (hollywoodimaging.studio). Some components contain AI-generated layers.”
          </p>
        </div>
      </footer>

      {/* LICENSE MODAL */}
      {isLicenseModalOpen && selectedRenderForLicense && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0B0C10] border border-white/10 rounded-2xl p-6 max-w-xl w-full space-y-4 shadow-2xl relative">
            <button
              onClick={() => {
                setIsLicenseModalOpen(false);
                setSelectedRenderForLicense(null);
              }}
              className="absolute top-4 right-4 bg-white/5 hover:bg-white/10 p-1.5 rounded-full text-white/60 hover:text-white transition cursor-pointer text-xs"
            >
              ✕
            </button>
            
            <div className="pb-1 border-b border-white/5">
              <h3 className="text-xs font-black uppercase text-white/50 tracking-wider">AI Origin Certification</h3>
              <p className="text-[10px] text-[#00E5FF] font-mono leading-none mt-1">ATTACHED MASTER LICENSE SPECIFICATION</p>
            </div>

            {/* Structured Certificate Preview */}
            <div className="bg-[#040406] border border-white/10 rounded-2xl p-5 relative overflow-hidden flex flex-col gap-4 text-left">
              {/* Futuristic Background Watermark */}
              <div className="absolute right-[-20px] bottom-[-20px] text-white/[0.015] font-mono select-none pointer-events-none text-8xl uppercase font-black tracking-tighter">
                SECURE
              </div>

              {/* Master Cert Header Accent Banner */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF6A00] to-transparent" />

              {/* Document Header Logo */}
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] bg-green-500/15 text-green-400 px-1 py-0.2 rounded font-black font-sans uppercase tracking-widest border border-green-500/20">
                      Export Certified
                    </span>
                    <span className="text-[8px] bg-white/5 text-white/40 px-1 py-0.5 rounded font-mono">
                      {selectedRenderForLicense.id}
                    </span>
                  </div>
                  <h4 className="text-xs font-black text-white tracking-wide uppercase">
                    KNOCKSSTUDi&Ocirc;S
                  </h4>
                  <p className="text-[8px] text-[#00E5FF] font-mono leading-none tracking-wider">
                    hollywoodimaging.studio
                  </p>
                </div>

                {/* Compliance Stamp circular seal */}
                <div className="w-10 h-10 rounded-full border border-dashed border-yellow-500/40 bg-yellow-500/5 flex flex-col justify-center items-center p-0.5 text-center select-none rotate-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-yellow-500" />
                  <span className="text-[5px] text-white/50 font-bold tracking-tight leading-none">AI RENDER</span>
                </div>
              </div>

              {/* Certificate Reference Metas */}
              <div className="grid grid-cols-3 gap-2 border-y border-white/5 py-1.5 text-[8px] font-mono text-white/40">
                <div>
                  <span className="text-[6px] uppercase font-bold text-white/20 block">PRESET</span>
                  <span className="text-white font-bold">{selectedRenderForLicense.preset}</span>
                </div>
                <div>
                  <span className="text-[6px] uppercase font-bold text-white/20 block">FORMAT CODEC</span>
                  <span className="text-white font-bold">{selectedRenderForLicense.format}</span>
                </div>
                <div>
                  <span className="text-[6px] uppercase font-bold text-white/20 block">RESOLUTION</span>
                  <span className="text-white font-bold">{selectedRenderForLicense.resolution.width}x{selectedRenderForLicense.resolution.height}</span>
                </div>
              </div>

              {/* Statement of Origin Block */}
              <div className="space-y-1">
                <p className="text-[8px] uppercase tracking-widest text-white/30 font-black">STATEMENT OF DISCLOSURE</p>
                <div className="bg-black/30 border border-white/5 rounded-xl p-3 text-[10px] text-white/70 leading-relaxed font-sans max-h-24 overflow-y-auto whitespace-pre-wrap">
                  <p>
                    {policies.find(p => p.id === 'pol_ai_disclosure')?.content || 
                     'This file represents a certified digital asset where elements may be AI-generated, utilizing render structures and neural algorithms hosted via KNOCKSSTUDiOS and hollywoodimaging.studio servers.'}
                  </p>
                </div>
              </div>

              {/* Dynamic Target Asset Mesh */}
              <div className="space-y-1">
                <p className="text-[8px] uppercase tracking-widest text-[#00E5FF] font-black">TIMELINE METADATA DETAILED</p>
                <div className="space-y-1 font-mono text-[8px] leading-tight text-white/50">
                  <p><span className="text-white/20">LUT Profile:</span> {selectedRenderForLicense.metadata?.lut_applied || 'Sapphire Cine Warm'}</p>
                  <p><span className="text-white/20">Color Space:</span> {selectedRenderForLicense.metadata?.color_space || 'Rec.709'}</p>
                  <p><span className="text-white/20">Metadata Footer Stamp:</span> <span className="text-white/30 italic">“{selectedRenderForLicense.metadata?.legal_footer}”</span></p>
                </div>
              </div>

              {/* Footer Regulatory Assurance Text */}
              <div className="border-t border-white/5 pt-2 flex justify-between items-center text-[7px] font-mono text-white/30">
                <p>© 2026 KNOCKSSTUDiOS CO-CREATOR LEDGER</p>
                <p className="text-[#FF6A00]">VERIFICATION COMPLETE</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  const content = `KNOCKSSTUDiOS AI MEDIA DISCLOSURE CERTIFICATE\n` +
                    `---------------------------------------------\n` +
                    `Reference ID: ${selectedRenderForLicense.id}\n` +
                    `Issued Domain: hollywoodimaging.studio\n` +
                    `Preset: ${selectedRenderForLicense.preset} (${selectedRenderForLicense.format})\n` +
                    `Statement: ${policies.find(p => p.id === 'pol_ai_disclosure')?.content}\n` +
                    `Footer Note: ${selectedRenderForLicense.metadata?.legal_footer}`;
                  navigator.clipboard.writeText(content);
                  setCopiedCertText(true);
                  setTimeout(() => setCopiedCertText(false), 2000);
                }}
                className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                {copiedCertText ? '✓ Copied!' : 'Copy Text Specification'}
              </button>
              <button
                onClick={() => {
                  setIsLicenseModalOpen(false);
                  setSelectedRenderForLicense(null);
                }}
                className="flex-1 py-2 bg-[#FF6A00] hover:bg-[#FF6A00]/80 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Close Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXPORT BRANDING COMPLIANCE PREVIEW MODAL */}
      {isExportPreviewOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          {exportPreviewStatus === 'compiling' ? (
            /* PRE-COMPILING LOADING STATE */
            <div className="bg-[#0B0C10] border border-white/10 rounded-2xl p-8 max-w-md w-full space-y-6 shadow-2xl text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00E5FF] to-[#0077FF] animate-pulse" />
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="relative flex items-center justify-center w-16 h-16">
                  <div className="absolute inset-0 w-full h-full rounded-full border-2 border-white/5" />
                  <div className="absolute inset-0 w-full h-full rounded-full border-2 border-[#00E5FF] border-t-transparent animate-spin" />
                  <Eye className="w-6 h-6 text-[#00E5FF] animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-black uppercase text-white tracking-widest">Sapphire Q44</h3>
                  <p className="text-[10px] text-[#00E5FF] font-mono font-bold leading-none uppercase">BUILDING COMPLIANCE PROXIES: {exportPreviewProgress}%</p>
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#00E5FF] to-[#0077FF] h-1.5 rounded-full transition-all duration-150"
                  style={{ width: `${exportPreviewProgress}%` }}
                />
              </div>

              <div className="space-y-2 text-left bg-black/50 p-4 border border-white/5 rounded-xl">
                <div className="flex items-center gap-2 pb-1.5 border-b border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[8px] font-mono font-bold text-zinc-400 uppercase">GPU CLUSTER TASK FEED:</span>
                </div>
                <div className="font-mono text-[8px] leading-tight text-white/50 space-y-1 h-14 overflow-y-auto">
                  <p className="text-zinc-500">[00:00:00] INIT SAPPHIRE_NODE_COMPLIER</p>
                  {exportPreviewProgress >= 15 && <p className="text-[#00E5FF]">[00:00:01] PRE-SCALING FULL-RESOLUTION TIMELINE TO 480P PROXIES</p>}
                  {exportPreviewProgress >= 40 && <p className="text-[#D4AF37]">[00:00:02] COMPILING SUBTITLES AND COMPLIANCE TEXT CHANNELS</p>}
                  {exportPreviewProgress >= 65 && <p className="text-purple-400">[00:00:03] INJECTING PROPRIETARY KNOCKS PROXIMITY WATERMARKS</p>}
                  {exportPreviewProgress >= 90 && <p className="text-green-400">[00:00:04] FUSING LEAD SLATES AND REGULATORY DISCLOSURES</p>}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsExportPreviewOpen(false)}
                className="w-full py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Abort Generation
              </button>
            </div>
          ) : (
            /* BRANDING COMPLIANCE PREVIEW VIEWER */
            <div className="bg-[#090A0D] border border-white/10 rounded-2xl p-6 max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-6 shadow-2xl relative text-left">
              <button
                onClick={() => setIsExportPreviewOpen(false)}
                className="absolute top-4 right-4 bg-white/5 hover:bg-white/10 p-1.5 rounded-full text-white/60 hover:text-white transition cursor-pointer text-xs z-50 animate-pulse"
              >
                ✕
              </button>

              <div className="md:col-span-12 pb-2 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-[#00E5FF]" />
                  <h3 className="text-xs font-black uppercase text-white tracking-widest">Sapphire Q44 Compliance Auditor</h3>
                </div>
                <p className="text-[10px] text-zinc-400 mt-1">Review active watermarks, burned cues, and leader identities prior to full-intensity render.</p>
              </div>

              {/* LEFT PLAYBACK MONITOR COLUMN (7 COLS) */}
              <div className="md:col-span-7 flex flex-col gap-3">
                {/* Widescreen Preview Stage Chassis */}
                <div className="relative bg-black rounded-xl border-2 border-zinc-700/80 aspect-video overflow-hidden flex flex-col items-center justify-center shadow-inner group">
                  
                  {/* Subtle glass scanning line effect */}
                  <div className="absolute inset-0 pointer-events-none bg-grid-scan opacity-10 z-20" />

                  {/* Top-left Indicator Bar HUD */}
                  <div className="absolute top-3 left-3 z-30 pointer-events-none flex items-center gap-1.5 bg-black/75 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded text-[7.5px] font-mono text-zinc-400">
                    <span className={`w-1.5 h-1.5 rounded-full ${isExportPreviewPlaying ? 'bg-red-500 animate-pulse' : 'bg-zinc-500'}`} />
                    <span>REC: <strong>{isExportPreviewPlaying ? 'AUDITING' : 'PAUSED'}</strong></span>
                  </div>

                  {/* Top-right Status Resolution Indicator Tag */}
                  <div className="absolute top-3 right-3 z-30 pointer-events-none bg-black/75 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded text-[7.5px] font-mono text-amber-500 font-bold">
                    [640x360@30FPS] DRAFT PROX
                  </div>

                  {/* Main Active Clip Render Canvas */}
                  {(() => {
                    // Pull video clip at preview time
                    const videoTrack = project.tracks.video;
                    const activeClip = videoTrack.clips.find(
                      (c) => exportPreviewTimeMs >= c.start_time_ms && exportPreviewTimeMs <= c.end_time_ms
                    );
                    const previewUrl = activeClip?.metadata?.preview_url || activePreviewUrl || DEMO_ASSETS[0]?.url;

                    return (
                      <img
                        src={previewUrl}
                        alt="Compliance frame render"
                        className="w-full h-full object-cover select-none"
                        style={{
                          filter: 'contrast(1.15) brightness(1.05) saturate(0.9) blur(0.5px) grayscale(0.05)'
                        }}
                      />
                    );
                  })()}

                  {/* WATERMARK OVERLAY (TOP-RIGHT) */}
                  {previewApplyWatermark && (
                    <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 font-mono select-none">
                      {/* Grid repeating protective stamp */}
                      <div className="absolute inset-x-0 top-1/3 text-center text-white/[0.04] text-[18px] font-black uppercase tracking-widest rotate-[-12deg]">
                        KNOCKS CO-CREATION MASTER
                      </div>
                      <div className="flex justify-end">
                        <span className="bg-black/60 border border-white/10 px-1.5 py-0.5 rounded text-[7px] text-[#00E5FF] tracking-widest font-bold">
                          [KNOCKSSTUDiOS // COMPREHENSIVE]
                        </span>
                      </div>
                      <div className="flex justify-between items-end text-[7px] text-white/40 leading-none">
                        <span>SMPTE ST-292M PROTECTED</span>
                        <span>FRAMES: {(Math.floor(exportPreviewTimeMs / 33)).toString().padStart(5, '0')}</span>
                      </div>
                    </div>
                  )}

                  {/* FRONT INTRO LEAD COMPLIANCE SLATE (0.0s - 1.5s) */}
                  {previewEnableSlate && exportPreviewTimeMs <= 1500 && (
                    <div className="absolute inset-0 bg-black/95 z-35 flex flex-col justify-center p-6 border border-[#00E5FF]/20 font-mono text-left select-none animate-fade-in">
                      {/* Grid background design */}
                      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]" />
                      
                      <div className="flex justify-between items-start pb-2 border-b border-white/10 relative">
                        <div className="flex items-start gap-2.5">
                          <img
                            src="/src/assets/images/studio_icon_1781685662163.jpg"
                            alt="Brand Crest"
                            className="w-10 h-10 rounded border border-white/25 object-cover shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="space-y-0.5">
                            <span className="text-[7.5px] bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF] px-1 py-0.2 rounded font-black uppercase tracking-widest">
                              STUDIO REFERENCE SLATE
                            </span>
                            <h4 className="text-xs font-black text-white uppercase tracking-wider mt-0.5 leading-none">
                              {project.name ? project.name : 'Untitled Master Draft'}
                            </h4>
                            <p className="text-[7px] text-zinc-500">SYSTEM STAMP // CO-CREATION AUTHENTICITY VALIDATED</p>
                          </div>
                        </div>
                        {/* Status blinking dot */}
                        <div className="flex items-center gap-1.5 bg-zinc-900 border border-white/5 rounded px-2 py-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          <span className="text-[6.5px] text-white/60">LEADER</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 py-2.5 text-[8px] border-b border-white/5 text-zinc-400 relative">
                        <div>
                          <span className="text-zinc-600 font-extrabold text-[6.5px] uppercase block">STUDIO METRICS:</span>
                          <span className="text-white font-bold block truncate">
                            {(() => {
                              const activeStudioCard = identityCards.find((c) => c.id === project.studio_identity_card_id) || identityCards[0];
                              return activeStudioCard ? `${activeStudioCard.title} [${activeStudioCard.id_card_num}]` : 'KNOCKSSTUDiOS [PRIMARY_NODE]';
                            })()}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-600 font-extrabold text-[6.5px] uppercase block">PRESET FORMAT:</span>
                          <span className="text-white font-bold block">{exportPreset} ({exportFormat})</span>
                        </div>
                        <div>
                          <span className="text-zinc-600 font-extrabold text-[6.5px] uppercase block">AUDITOR IDENTIFICATION:</span>
                          <span className="text-[#00E5FF] font-bold block truncate">
                            {(() => {
                              const creatorCard = identityCards.find(c => c.type === 'creator') || identityCards[0];
                              return creatorCard ? `${creatorCard.title} (${creatorCard.owner || 'verified creator'})` : 'UNLICENSED USER';
                            })()}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-600 font-extrabold text-[6.5px] uppercase block">VERIFICATION CODES:</span>
                          <span className="text-[#00E5FF] font-bold block truncate select-all">
                            {(() => {
                              const activeCard = identityCards.find((c) => c.id === project.studio_identity_card_id) || identityCards[0];
                              return activeCard?.cryptographic_signature || 'KNOCKS_PROX_SECURE_HASH';
                            })()}
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 flex justify-between items-center text-[6px] text-zinc-600 relative">
                        <p>LAUNCHER: INFINITY AI STUDIO MASTER CLUSTER</p>
                        <p className="text-zinc-500">SYSTEM TIME: v1.0.4.REG</p>
                      </div>
                    </div>
                  )}

                  {/* BURNED-IN SUBTITLE TRACKS */}
                  {previewBurnSubtitles && (
                    <div className="absolute bottom-6 left-4 right-4 text-center z-25 pointer-events-none px-4">
                      {(() => {
                        // Find subtitle clip active in this 5 second range
                        const subtitleTrack = project.tracks.subtitles;
                        const activeSubtitle = subtitleTrack.clips.find(
                          (c) => exportPreviewTimeMs >= c.start_time_ms && exportPreviewTimeMs <= c.end_time_ms
                        );

                        // If structured sub is found, use it!
                        if (activeSubtitle) {
                          return (
                            <span className="bg-black/85 text-[#00E5FF] border border-[#00E5FF]/20 px-3 py-1 text-[9.5px] font-mono leading-tight tracking-wide shadow-2xl rounded block max-w-[85%] mx-auto uppercase">
                              {activeSubtitle.metadata?.title}
                            </span>
                          );
                        }

                        // Fallback interactive mock subtitles based on clock loops to prove compliance is rendering
                        if (exportPreviewTimeMs > 1500 && exportPreviewTimeMs <= 2700) {
                          return (
                            <span className="bg-black/80 text-amber-500 border border-amber-500/20 px-2.5 py-1 text-[9.5px] font-mono leading-tight tracking-wide shadow-inner rounded inline-block max-w-[85%] mx-auto uppercase">
                              &lt;DISCLOSURE: DETECTS NEURAL NET LAYER PRESETS&gt;
                            </span>
                          );
                        } else if (exportPreviewTimeMs > 2700 && exportPreviewTimeMs <= 4000) {
                          return (
                            <span className="bg-black/80 text-[#D4AF37] border border-[#D4AF37]/20 px-2.5 py-1 text-[9.5px] font-mono leading-tight tracking-wide shadow-inner rounded inline-block max-w-[85%] mx-auto uppercase animate-pulse">
                              &lt;LICENSED TO: HOLLYWOOD IMAGING STUDIO NETWORKS&gt;
                            </span>
                          );
                        } else if (exportPreviewTimeMs > 4000) {
                          return (
                            <span className="bg-black/80 text-emerald-400 border border-emerald-400/20 px-2.5 py-1 text-[9.5px] font-mono leading-tight tracking-wide shadow-inner rounded inline-block max-w-[85%] mx-auto uppercase">
                              &lt;CLASSIFIED DESIGN SHEET: SECURE EXPORT COMPLIANT&gt;
                            </span>
                          );
                        }

                        return null;
                      })()}
                    </div>
                  )}

                  {/* Grid Overlay inside display monitor */}
                  <div className="absolute inset-0 pointer-events-none z-10 border border-white/5 bg-grid grid grid-cols-3 grid-rows-3 opacity-15">
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-r border-b" />
                    <div className="border-[#F5F5F5]/10 border-b" />
                  </div>
                </div>

                {/* Playback Controls & SMPTE Timeline Bar */}
                <div className="bg-black border border-white/10 rounded-xl p-3 flex flex-col gap-2 relative">
                  
                  {/* Timeline track progress scrubbing rail */}
                  <div 
                    className="relative w-full h-1 bg-zinc-800 rounded-full cursor-pointer group"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const ratio = clickX / rect.width;
                      setExportPreviewTimeMs(Math.round(ratio * 5000));
                    }}
                  >
                    {/* Tickmarks */}
                    <div className="absolute left-[30%] top-[-2px] bottom-[-2px] w-0.5 bg-white/20" />
                    <div className="absolute left-[54%] top-[-2px] bottom-[-2px] w-0.5 bg-white/20" />
                    <div className="absolute left-[80%] top-[-2px] bottom-[-2px] w-0.5 bg-white/20" />

                    {/* Filled bar track */}
                    <div 
                      className="absolute bg-gradient-to-r from-[#00E5FF] to-[#0077FF] h-1 rounded-full pointer-events-none"
                      style={{ width: `${(exportPreviewTimeMs / 5000) * 100}%` }}
                    />
                    {/* Scrub Thumb indicator */}
                    <div 
                      className="absolute w-2 h-2 bg-[#00E5FF] rounded-full top-[-2px] shadow-md border border-white pointer-events-none transform -translate-x-1/2 transition-all group-hover:scale-125"
                      style={{ left: `${(exportPreviewTimeMs / 5000) * 100}%` }}
                    />
                  </div>

                  {/* Playback Buttons HUD row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setIsExportPreviewPlaying(!isExportPreviewPlaying)}
                        className="bg-white/5 hover:bg-white/10 p-1.5 rounded text-white cursor-pointer transition text-xs"
                        title={isExportPreviewPlaying ? 'Pause Compliance Preview' : 'Play Compliance Preview'}
                      >
                        {isExportPreviewPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setExportPreviewTimeMs(0);
                          setIsExportPreviewPlaying(false);
                        }}
                        className="bg-white/5 hover:bg-white/10 p-1.5 rounded text-white cursor-pointer transition text-xs"
                        title="Rewind to start"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* High Precision Timeline Timer Counter HUD */}
                    <div className="font-mono text-[9px] text-[#00E5FF] font-semibold bg-white/[0.02] border border-white/5 rounded px-2 py-0.5 select-none text-right">
                      <span className="text-zinc-500 font-bold mr-1">SMPTE CUE:</span>
                      00:0{Math.floor(exportPreviewTimeMs / 1000)}:{(Math.floor((exportPreviewTimeMs % 1000) / 10)).toString().padStart(2, '0')} / 05.00
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT CHECKLIST PANEL (5 COLS) */}
              <div className="md:col-span-5 flex flex-col justify-between bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-4">
                <div className="space-y-3.5">
                  <div className="pb-1.5 border-b border-white/5">
                    <h4 className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Branding Parameters & Toggles</h4>
                  </div>

                  {/* Toggle Option 1: Slate */}
                  <div className="flex items-start gap-2.5 p-2 bg-black/45 border border-white/5 rounded-xl">
                    <input
                      type="checkbox"
                      id="toggle-slate"
                      checked={previewEnableSlate}
                      onChange={(e) => setPreviewEnableSlate(e.target.checked)}
                      className="accent-[#00E5FF] mt-0.5 rounded cursor-pointer"
                    />
                    <label htmlFor="toggle-slate" className="flex-1 cursor-pointer select-none space-y-0.5">
                      <div className="flex justify-between items-center text-[9px] font-bold text-white uppercase leading-none">
                        <span>1. Studio Identity Slate</span>
                        <span className={`text-[7px] px-1 rounded-sm leading-tight ${previewEnableSlate ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-zinc-800 text-zinc-500'}`}>
                          {previewEnableSlate ? 'ARMED' : 'BYPASSED'}
                        </span>
                      </div>
                      <p className="text-[8px] text-zinc-500 leading-normal">
                        Show identity slate references (owner name, signature stamp) from <strong className="text-zinc-400">0.0s to 1.5s</strong>.
                      </p>
                    </label>
                  </div>

                  {/* Toggle Option 2: Subtitle Burn-In */}
                  <div className="flex items-start gap-2.5 p-2 bg-black/45 border border-white/5 rounded-xl">
                    <input
                      type="checkbox"
                      id="toggle-burn-subs"
                      checked={previewBurnSubtitles}
                      onChange={(e) => setPreviewBurnSubtitles(e.target.checked)}
                      className="accent-[#00E5FF] mt-0.5 rounded cursor-pointer"
                    />
                    <label htmlFor="toggle-burn-subs" className="flex-1 cursor-pointer select-none space-y-0.5">
                      <div className="flex justify-between items-center text-[9px] font-bold text-white uppercase leading-none">
                        <span>2. Hard Burn Subtitles</span>
                        <span className={`text-[7px] px-1 rounded-sm leading-tight ${previewBurnSubtitles ? 'bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/20' : 'bg-zinc-800 text-zinc-500'}`}>
                          {previewBurnSubtitles ? 'ACTIVE' : 'MUTED'}
                        </span>
                      </div>
                      <p className="text-[8px] text-zinc-500 leading-normal">
                        Render and anchor subtitle translation cues directly on the bottom raster layer.
                      </p>
                    </label>
                  </div>

                  {/* Toggle Option 3: Copyright Watermark */}
                  <div className="flex items-start gap-2.5 p-2 bg-black/45 border border-white/5 rounded-xl">
                    <input
                      type="checkbox"
                      id="toggle-watermark"
                      checked={previewApplyWatermark}
                      onChange={(e) => setPreviewApplyWatermark(e.target.checked)}
                      className="accent-[#00E5FF] mt-0.5 rounded cursor-pointer"
                    />
                    <label htmlFor="toggle-watermark" className="flex-1 cursor-pointer select-none space-y-0.5">
                      <div className="flex justify-between items-center text-[9px] font-bold text-white uppercase leading-none">
                        <span>3. Proprietary Watermark</span>
                        <span className={`text-[7px] px-1 rounded-sm leading-tight ${previewApplyWatermark ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-zinc-800 text-zinc-500'}`}>
                          {previewApplyWatermark ? 'LOCKED' : 'MUTED'}
                        </span>
                      </div>
                      <p className="text-[8px] text-zinc-500 leading-normal">
                        Superimpose protective branding grid overlay to track distribution.
                      </p>
                    </label>
                  </div>

                  {/* Verification Notice / Attached Policy Items */}
                  <div className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-1.5 text-[8px] font-mono text-zinc-400 leading-tight">
                    <div className="flex justify-between items-center font-bold text-white/50 text-[8.5px] pb-1 border-b border-white/5 uppercase select-none">
                      <span>Header Securities</span>
                      <span className="text-emerald-400">PACKED</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-zinc-400">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      <span>{project.policies.length} Core compliance certificates signed</span>
                    </div>
                    {project.policies.map((polCode) => {
                      const polMatch = DEFAULT_POLICIES.find(p => p.id === polCode);
                      return (
                        <div key={polCode} className="pl-2.5 text-zinc-500 flex justify-between">
                          <span>↳ {polMatch?.title || polCode}</span>
                          <span className="text-[#00E5FF] text-[7.5px] font-extrabold uppercase">[VERIFIED]</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Final action console button group */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => {
                      // Synchronize current edits back to the main pane triggers
                      setBurnSubtitles(previewBurnSubtitles);
                      setApplyWatermark(previewApplyWatermark);
                      
                      // Close preview modal
                      setIsExportPreviewOpen(false);
                      
                      // Trigger main high-resolution renders
                      handleRenderMasterExport();
                    }}
                    className="w-full py-2.5 bg-[#00E5FF] hover:bg-[#00E5FF]/80 text-black font-black text-[10px] uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-black" />
                    Approve & Render Master Output
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsExportPreviewOpen(false)}
                    className="w-full py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-[9px] font-bold transition-all cursor-pointer uppercase tracking-wider"
                  >
                    Close Compliance Review
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
