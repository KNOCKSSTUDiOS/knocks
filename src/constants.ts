import { StudioIdentityCard, PolicyDocument, ProjectAsset } from './types';

export const DEFAULT_IDENTITY_CARDS: StudioIdentityCard[] = [
  {
    id: 'studio_knocks',
    type: 'studio',
    name: 'KNOCKSSTUDiOS',
    logoUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=200&auto=format&fit=crop',
    primaryColor: '#D4AF37', // Gold / Bronze Accent
    secondaryColor: '#090A0E', // Dark Carbon Obsidian
    legal_text: 'KNOCKSSTUDiOS and hollywoodimaging.studio are registered trademarks of KNOCKSSTUDiOS Media Group. Some layers, visual architectures, and rendering elements in this physical media file is certified as co-created with Sapphire Q44 Neural Engine.',
    rights_statement: 'Proprietary Hollywood-grade AI pipeline. Master ownership by KNOCKSSTUDiOS. All rights reserved.',
    owner_creator: 'KNOCKSSTUDiOS Syndicate',
    registered_domains: 'hollywoodimaging.studio',
    device_grade: 'Sapphire Q44 Tensor Cluster v4',
    engine_signature: 'KNOCKS-SAPPHIRE-Q44-SYS'
  },
  {
    id: 'engine_sapphire',
    type: 'engine',
    name: 'Sapphire Q44 Engine',
    logoUrl: 'https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=200&auto=format&fit=crop',
    primaryColor: '#00d2ff', // Sapphire Blue
    secondaryColor: '#050a12',
    legal_text: 'Precision Tensor Interpolation Model v4.4. Licensed under High-Performance Computing Act 2026.',
    rights_statement: 'Optimized floating point operations with auto-upscaling. Real-time NLE pipeline.',
    owner_creator: 'KNOCKSSTUDiOS R&D',
    registered_domains: 'hollywoodimaging.studio',
    device_grade: 'Tensor Core Cluster Q-44',
    engine_signature: 'SAPPHIRE-Q44-ULTRA'
  },
  {
    id: 'engine_infinity',
    type: 'engine',
    name: 'Infinity Engine v4.9',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
    primaryColor: '#f43f5e', // Cyber Pink
    secondaryColor: '#0f020c',
    legal_text: 'Generative Multi-Modal Cinema Platform. Fully dynamic render synchronization state.',
    rights_statement: 'High-fidelity cinematic video and audio cross-lock mechanics.',
    owner_creator: 'KNOCKSSTUDiOS R&D',
    registered_domains: 'hollywoodimaging.studio',
    device_grade: 'FP16-Ready Neural Engine-Grade Matrix',
    engine_signature: 'INFINITY-MM-4900'
  },
  {
    id: 'creator_primary',
    type: 'creator',
    name: 'Lead Director',
    logoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    primaryColor: '#eab308', // Creator Gold
    secondaryColor: '#0d0d00',
    legal_text: 'Certified Filmmaker at hollywoodimaging.studio. Direct access to Sapphire clusters.',
    rights_statement: 'Creatorship rights applied to generated footage sequences, subject to AI media disclosures.',
    owner_creator: 'Authorized Creator #9021',
    registered_domains: 'hollywoodimaging.studio',
    device_grade: 'RTX 6000 Ada Local Node / Cloud Uplink',
    engine_signature: 'DIR-CREATOR-9021'
  }
];

export const DEFAULT_POLICIES: PolicyDocument[] = [
  {
    id: 'pol_ai_disclosure',
    title: 'AI Media Disclosure',
    code: 'ai_disclosure',
    content: 'Disclosure statement: This media was co-created using INFINITY AI STUDIO generative intelligence. Neural synthesis (Sapphire Q44 Engine) was utilized for visual frame rendering and automated music synchronization flow. Some cinematic components may contain AI-generated layers.',
    isRequired: true,
    burnInDefault: true
  },
  {
    id: 'pol_terms',
    title: 'Terms of Use',
    code: 'terms',
    content: 'By utilizing hollywoodimaging.studio servers, you license all generated clips under the KNOCKSSTUDiOS Interactive Distribution License. Commercially certifiable provided the original project retains the digital metadata watermarks intact.',
    isRequired: true,
    burnInDefault: false
  },
  {
    id: 'pol_trademark',
    title: 'Trademark Notice',
    code: 'trademark',
    content: 'The trademarks KNOCKSSTUDiOS, Hollywood Imaging Studio, Sapphire Q44 Engine, and Infinity Engine are exclusive properties of KNOCKSSTUDiOS and its global subsidiaries.',
    isRequired: true,
    burnInDefault: true
  },
  {
    id: 'pol_copyright',
    title: 'Copyright Notice',
    code: 'copyright',
    content: 'Copyright (c) 2026 KNOCKSSTUDiOS. All underlying system architectures, rendering signatures, and compiled film end-cards hold strict digital copyright registrations in world jurisdictions.',
    isRequired: true,
    burnInDefault: true
  },
  {
    id: 'pol_studio_rights',
    title: 'Studio Rights Statement',
    code: 'studio_rights',
    content: 'KNOCKSSTUDiOS retains rights to verify and audit generation frequency and logs on the hollywoodimaging.studio portal. Output metadata signatures remain verified on the public ledger.',
    isRequired: false,
    burnInDefault: false
  },
  {
    id: 'pol_creator_rights',
    title: 'Creator Rights Statement',
    code: 'creator_rights',
    content: 'Registered creators hold priority distribution rights for all completed renders. Original prompts and character configurations remain intellectual property of their respective creators.',
    isRequired: false,
    burnInDefault: false
  }
];

export const DEMO_ASSETS: ProjectAsset[] = [
  {
    id: 'demo_img_1',
    type: 'image',
    source: 'generated',
    url: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=800&auto=format&fit=crop',
    metadata: {
      prompt: 'Cinematic wide shot of a futuristic cyberpunk city with towering holographic posters and glowing green neon towers, hyper-detailed, 8k',
      style: 'photoreal',
      seed: 8872134,
      model: 'gemini-3.1-flash-image',
      caption: 'Rendered via Sapphire Q44. Depth of field active. Atmospheric scattering matches Blade Runner.',
      created_at: new Date().toISOString()
    }
  },
  {
    id: 'demo_img_2',
    type: 'image',
    source: 'generated',
    url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop',
    metadata: {
      prompt: 'Character sheet, anime style male warrior with a glowing matrix sword, emerald green cape, cinematic detailed action pose',
      style: 'anime',
      seed: 55431,
      model: 'gemini-2.5-flash-image',
      caption: 'Cel shaded rendering. Zero-aliasing filter requested.',
      created_at: new Date().toISOString()
    }
  },
  {
    id: 'demo_vid_1',
    type: 'video',
    source: 'generated',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    metadata: {
      prompt: 'Dolly-in camera tracking through high-tech server racks pulsating with glowing neon green LED circuits, steam vents, 4k',
      style: 'photoreal',
      seed: 9238472,
      duration_s: 8,
      fps: 24,
      camera_type: 'dolly',
      model: 'veo-3.1-lite-generate-preview',
      caption: 'Rendered with dual NVIDIA H100 clusters. Seamless motion vectors verified.',
      created_at: new Date().toISOString()
    }
  }
];
