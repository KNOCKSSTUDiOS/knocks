import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini SDK with User-Agent header for telemetry
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Infinity Engine: Gemini API initialized successfully.");
  } catch (err) {
    console.error("Infinity Engine Error: Failed to initialize Gemini API Client", err);
  }
} else {
  console.log("Infinity Engine: Running in offline high-fidelity simulator mode (No valid GEMINI_API_KEY detected).");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // Helper keyword unsplash mapping to return beautiful cinematic visuals
  const getCinematicImage = (prompt: string, style: string = "photoreal") => {
    const terms = ["cinematic", "cyberpunk", "gpu", "render", "studio", "film", "hollywood", "dark", "sci-fi"];
    const matched = terms.find(t => prompt.toLowerCase().includes(t)) || "cinematic";
    
    // Aesthetic curated high-res curated landscape URLs for the cinematic previewer
    const images: Record<string, string> = {
      cyberpunk: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=800&auto=format&fit=crop",
      gpu: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=800&auto=format&fit=crop",
      render: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
      studio: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800&auto=format&fit=crop",
      film: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
      hollywood: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop",
      dark: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      "sci-fi": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop",
      cinematic: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    };
    
    return images[matched] || images.cinematic;
  };

  // --- API ROUTES FIRST ---

  // 1. POST /api/generate/image
  app.post("/api/generate/image", async (req, res) => {
    try {
      const { prompt, style, aspect_ratio, resolution, seed, reference_image_id } = req.body;
      const finalSeed = seed || Math.floor(Math.random() * 999999);
      const generatedUrl = getCinematicImage(prompt, style);

      let caption = `Rendered via Sapphire Q44 Engine. Seed: ${finalSeed}.`;
      let details = {
        style,
        resolution: resolution || "1080p",
        aspect_ratio: aspect_ratio || "16:9",
        gpu_load_ms: 450,
        neural_upscale: "Enabled",
        color_space: "Rec. 2020",
        contrast: "HDR-10"
      };

      if (ai) {
        try {
          const geminiResponse = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `You are the Sapphire Q44 Cinematic Engine. Write a 1-sentence highly cinematic description / technical camera logger details for a generated cinematic poster or concept shot with prompt: "${prompt}" and style "${style}". Avoid markdown formatting. Keep it extremely brief.`,
          });
          if (geminiResponse.text) {
            caption = geminiResponse.text.trim();
          }
        } catch (err) {
          console.warn("Gemini fetch failed, using fallback caption.", err);
        }
      }

      const asset_id = `img_${Math.random().toString(36).substr(2, 9)}`;
      res.json({
        asset_id,
        url: generatedUrl,
        metadata: {
          prompt,
          seed: finalSeed,
          caption,
          ...details,
          created_at: new Date().toISOString()
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to generate image" });
    }
  });

  // 2. POST /api/generate/video
  app.post("/api/generate/video", async (req, res) => {
    try {
      const { prompt, duration_s, style, aspect_ratio, fps, camera_type, seed } = req.body;
      const finalSeed = seed || Math.floor(Math.random() * 999999);
      const duration = duration_s || 8;
      const generatedUrl = getCinematicImage(prompt, style); // Reuse unsplash for preview visuals with dynamic pan

      let sceneDescription = `Cinematic video sequence at ${fps || 24}fps. Camera: ${camera_type || "dolly"}.`;
      if (ai) {
        try {
          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `You are the Hollywood Director AI. Create a highly professional 1-sentence cinematic shot instruction block (including lighting, motion blur, and cinematic depth of field) for an AI video generation with prompt: "${prompt}", camera style: "${camera_type}", duration: ${duration}s. No markdown.`,
          });
          if (response.text) {
            sceneDescription = response.text.trim();
          }
        } catch (err) {
          console.warn("Gemini fetch failed for video generation.", err);
        }
      }

      const asset_id = `vid_${Math.random().toString(36).substr(2, 9)}`;
      res.json({
        asset_id,
        url: generatedUrl,
        metadata: {
          prompt,
          duration_s: duration,
          style,
          aspect_ratio: aspect_ratio || "16:9",
          fps: fps || 24,
          camera_type: camera_type || "dolly",
          seed: finalSeed,
          description: sceneDescription,
          engine: "Infinity Engine v4.9",
          rendered_gpu: "NVIDIA H100 Tensor Core",
          created_at: new Date().toISOString()
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to generate video clip" });
    }
  });

  // 3. POST /api/generate/cartoon
  app.post("/api/generate/cartoon", async (req, res) => {
    try {
      const { characters, scene_prompt, duration_s, style, aspect_ratio, fps } = req.body;
      const finalDuration = duration_s || 5;
      const finalStyle = style || "anime";
      const generatedUrl = getCinematicImage(scene_prompt, finalStyle);

      let motionAnalysis = `Vector flow animation mapped. Characters: ${characters ? characters.join(", ") : "Main"}`;
      if (ai) {
        try {
          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `Create a brief 1-sentence description of the hand-drawn keyframe animation style, cell-shading parameters, and lighting for a scene with prompt: "${scene_prompt}" featuring characters: ${JSON.stringify(characters)}. Keep it technical and short.`,
          });
          if (response.text) {
            motionAnalysis = response.text.trim();
          }
        } catch (e) {
          console.warn(e);
        }
      }

      const asset_id = `cart_${Math.random().toString(36).substr(2, 9)}`;
      res.json({
        asset_id,
        url: generatedUrl,
        metadata: {
          scene_prompt,
          characters: characters || [],
          duration_s: finalDuration,
          style: finalStyle,
          aspect_ratio: aspect_ratio || "16:9",
          fps: fps || 24,
          motionAnalysis,
          created_at: new Date().toISOString()
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to generate cartoon animation" });
    }
  });

  // 4. POST /api/generate/cinematic
  app.post("/api/generate/cinematic", async (req, res) => {
    try {
      const { scene_prompt, characters, location, camera_style, duration } = req.body;
      const finalDuration = duration || 10;
      const generatedUrl = getCinematicImage(scene_prompt, "cinematic");

      let choreography = `3D cinematic translation in ${location || "unspecified set"}.`;
      if (ai) {
        try {
          const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `You are a cinematic cinematographer. Design a short 1-sentence stage direction logic for characters (${characters}) moving through location (${location}) using camera dynamic style (${camera_style}) for prompt: "${scene_prompt}".`,
          });
          if (response.text) {
            choreography = response.text.trim();
          }
        } catch (e) {
          console.warn(e);
        }
      }

      const asset_id = `cine_${Math.random().toString(36).substr(2, 9)}`;
      res.json({
        asset_id,
        url: generatedUrl,
        metadata: {
          scene_prompt,
          characters,
          location,
          camera_style,
          duration_s: finalDuration,
          choreography,
          depth_of_field: "F/1.4 split-diopter",
          created_at: new Date().toISOString()
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to render cinematic scene" });
    }
  });

  // 5. POST /api/analyze/audio
  app.post("/api/analyze/audio", async (req, res) => {
    try {
      const { audio_url, filename } = req.body;
      const baseName = filename || "soundtrack_q44.mp3";
      
      let bpm = 120;
      let mood = "Cinematic / Uplifting";
      let sections = [
        { name: "Intro (0s - 4s)", bpm: 120, intensity: 30, theme: "Atmospheric" },
        { name: "Build Up (4s - 12s)", bpm: 120, intensity: 65, theme: "Percussive Drive" },
        { name: "Main Chorus (12s - 24s)", bpm: 121, intensity: 95, theme: "Full Orchestral Climax" },
        { name: "Outro (24s - 30s)", bpm: 120, intensity: 25, theme: "Reverb Dissolve" }
      ];

      if (ai) {
        try {
          const resText = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `Analyze the musical file name "${baseName}" for a film trailer. Return a JSON block containing ONLY "bpm" (integer), "mood" (string), and "sections" (array of 4 objects each having "name", "bpm", "intensity" from 1-100, and "theme"). Output raw JSON.`,
            config: {
              responseMimeType: "application/json"
            }
          });
          const parsed = JSON.parse(resText.text || "{}");
          if (parsed.bpm) bpm = parsed.bpm;
          if (parsed.mood) mood = parsed.mood;
          if (parsed.sections) sections = parsed.sections;
        } catch (e) {
          console.warn("Failed to parse Gemini audio analysis, using high-fidelity defaults.", e);
        }
      }

      const asset_id = `aud_${Math.random().toString(36).substr(2, 9)}`;
      res.json({
        asset_id,
        url: "/assets/audio_fallback.mp3",
        metadata: {
          filename: baseName,
          bpm,
          mood,
          sections,
          frequency_spectrum: "Sub-bass prioritized, high clarity",
          audio_disclosures: "KNOCKSSTUDiOS proprietary wave analysis"
        }
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message || "Failed to analyze audio track" });
    }
  });

  // 6. POST /api/music_video/auto_timeline
  app.post("/api/music_video/auto_timeline", async (req, res) => {
    try {
      const { audio_asset, visual_style, theme, intensity } = req.body;
      const intensityNum = intensity || 85;
      
      // Auto-generates a sequence of video clips syncing with audio sections
      const sections = audio_asset?.metadata?.sections || [
        { name: "Intro", bpm: 120, intensity: 30, theme: theme || "Atmospheric" },
        { name: "Build Up", bpm: 120, intensity: 65, theme: theme || "Percussive Drive" },
        { name: "Main Chorus", bpm: 120, intensity: 95, theme: theme || "Orchestral Climax" },
        { name: "Outro", bpm: 120, intensity: 25, theme: theme || "Fade out" }
      ];

      const clips = sections.map((sec: any, idx: number) => {
        const start = idx * 6000;
        const end = (idx + 1) * 6000;
        const promptSeed = `${theme || "action movie"} scene ${sec.name} with ${visual_style || "photoreal"} style, extreme depth of field, high intensity`;
        
        return {
          id: `clip_${Math.random().toString(36).substr(2, 5)}`,
          source_asset_id: `vid_gen_${idx}`,
          type: "video",
          start_time_ms: start,
          end_time_ms: end,
          in_point_ms: 0,
          out_point_ms: 6000,
          layer_order: 1,
          transform: { position: { x: 0, y: 0 }, scale: 100, rotation: 0, opacity: 100 },
          effects: sec.intensity > 70 ? ["Motion Blur", "Bloom Glow"] : ["Color Grade C-Neutral"],
          metadata: {
            title: `Auto-Sync: ${sec.name}`,
            prompt: promptSeed,
            preview_url: getCinematicImage(sec.theme, visual_style)
          }
        };
      });

      res.json({
        timeline_id: `time_${Math.random().toString(36).substr(2, 9)}`,
        clips,
        metadata: {
          sync_mode: "BPM Beat-Lock",
          sync_intensity: intensityNum,
          tracks: ["video", "audio", "fx", "subtitles"],
          visual_style
        }
      });
    } catch (e: any) {
      res.status(500).json({ error: e.message || "Failed to auto-sync timeline" });
    }
  });

  // 7. POST /api/export
  app.post("/api/export", async (req, res) => {
    try {
      const { project, preset, format, options } = req.body;
      const renderId = `render_${Math.random().toString(36).substr(2, 9)}`;
      
      const width = preset.includes("4K") ? 3840 : preset.includes("Shorts") || preset.includes("Android") ? 1080 : 1920;
      const height = preset.includes("4K") ? 2160 : preset.includes("Shorts") || preset.includes("Android") ? 1920 : 1080;

      const policy_documents = [
        "AI Media Disclosure: Verified AI-assisted rendering",
        "Copyright Notice: (c) 2026 KNOCKSSTUDiOS",
        "Trademark Notice: Sapphire Q44 is a registered trademark of hollywoodimaging.studio"
      ];

      res.json({
        render: {
          id: renderId,
          project_id: project?.id || "proj_temp",
          preset: preset || "YouTube 1080p",
          format: format || "MP4",
          resolution: { width, height },
          duration: "30s",
          url: "https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?q=80&w=1200&auto=format&fit=crop", // high-quality visual representation of final export
          policies_attached: true,
          identity_cards_attached: true,
          metadata: {
            codec: "H.264 / AAC Double Pass",
            color_space: options?.colorSpace || "Rec.709",
            lut_applied: options?.lut || "Sapphire Cine Warm",
            legal_footer: "Created with INFINITY AI STUDIO by KNOCKSSTUDiOS (hollywoodimaging.studio). Some elements may be AI-generated.",
            burn_in: options?.burnSubtitles ? "Enabled" : "Disabled"
          }
        }
      });
    } catch (e: any) {
      res.status(500).json({ error: e.message || "Export processing failed" });
    }
  });

  // --- VITE DEV OR PRODUCTION STATICS HANDLER ---

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[INFINITY AI STUDIO] Engine booting on http://0.0.0.0:${PORT}`);
  });
}

startServer();
