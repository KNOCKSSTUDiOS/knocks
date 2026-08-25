export interface StudioIdentityCard {
  id: string;
  type: 'studio' | 'creator' | 'engine' | 'project';
  name: string;
  logoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  legal_text: string;
  rights_statement: string;
  owner_creator: string;
  registered_domains: string;
  device_grade: string;
  engine_signature: string;
}

export interface PolicyDocument {
  id: string;
  title: string;
  code: 'ai_disclosure' | 'terms' | 'trademark' | 'copyright' | 'studio_rights' | 'creator_rights';
  content: string;
  isRequired: boolean;
  burnInDefault: boolean;
}

export interface Resolution {
  width: number;
  height: number;
}

export interface Transform {
  position: { x: number; y: number };
  scale: number;
  rotation: number;
  opacity: number;
}

export interface Clip {
  id: string;
  source_asset_id: string;
  start_time_ms: number;
  end_time_ms: number;
  in_point_ms: number;
  out_point_ms: number;
  transform: Transform;
  effects: string[];
  layer_order: number;
  metadata?: {
    title: string;
    prompt?: string;
    preview_url?: string;
  };
}

export interface Track {
  id: string;
  type: 'video' | 'audio' | 'fx' | 'subtitles';
  clips: Clip[];
}

export interface ProjectAsset {
  id: string;
  type: 'image' | 'video' | 'audio' | 'identity' | 'other';
  source: 'generated' | 'uploaded';
  url: string;
  metadata: {
    prompt?: string;
    style?: string;
    seed?: number;
    model?: string;
    duration_s?: number;
    fps?: number;
    camera_type?: string;
    characters?: string[];
    choreography?: string;
    caption?: string;
    frequency_spectrum?: string;
    bpm?: number;
    sections?: any[];
    [key: string]: any;
  };
}

export interface ExportRender {
  id: string;
  project_id: string;
  preset: string;
  format: string;
  resolution: Resolution;
  duration: string;
  url: string;
  policies_attached: boolean;
  identity_cards_attached: boolean;
  status: 'rendering' | 'completed' | 'failed';
  progress: number;
  metadata?: {
    codec?: string;
    color_space?: string;
    lut_applied?: string;
    legal_footer?: string;
    burn_in?: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  owner_creator_id: string;
  studio_identity_card_id: string;
  engine_identity_card_ids: string[];
  policies: string[]; // PolicyDocument codes or IDs
  aspect_ratio: '16:9' | '9:16' | '1:1' | '4:3' | '2.39:1';
  resolution: Resolution;
  fps: number;
  tracks: {
    video: Track;
    audio: Track;
    fx: Track;
    subtitles: Track;
  };
  assets: ProjectAsset[];
  renders: ExportRender[];
  created_at: string;
  updated_at: string;
}

export type EditorMode =
  | 'image'
  | 'video'
  | 'cartoon'
  | 'music'
  | 'cinematic'
  | 'timeline'
  | 'export'
  | 'identity'
  | 'policies'
  | 'subscriptions';
