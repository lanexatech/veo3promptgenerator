import { GoogleGenAI, Type, GenerateContentParameters, Part } from "@google/genai";
import { PromptData } from '../types';

// Inisialisasi klien AI secara langsung dengan API key dari environment variables
// sesuai dengan pedoman untuk memastikan kompatibilitas dengan lingkungan eksekusi.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        ide_prompt: { type: Type.STRING },
        subjek: { type: Type.STRING },
        usia: { type: Type.STRING },
        warna_kulit: { type: Type.STRING },
        wajah: { type: Type.STRING },
        rambut: { type: Type.STRING },
        pakaian: { type: Type.STRING },
        asal: { type: Type.STRING },
        asesoris: { type: Type.STRING },
        aksi: { type: Type.STRING },
        ekspresi: { type: Type.STRING },
        tempat: { type: Type.STRING },
        waktu: { type: Type.STRING },
        gerakan_kamera: { type: Type.STRING },
        pencahayaan: { type: Type.STRING },
        gaya_video: { type: Type.STRING },
        kualitas_video: { type: Type.STRING },
        suasana_video: { type: Type.STRING },
        suara_atau_musik: { type: Type.STRING },
        kalimat_yang_diucapkan: { type: Type.STRING },
        detail_tambahan: { type: Type.STRING },
        negative_prompt: { type: Type.STRING },
    },
};

export const developPrompt = async (idea: string, imageBase64: string | null): Promise<PromptData> => {
    const systemInstruction = `Anda adalah seorang ahli dalam membuat prompt untuk model AI video Veo 3. Berdasarkan ide atau gambar yang diberikan, isi semua kolom yang diminta dalam format JSON. Kembangkan setiap detail agar menjadi deskriptif dan kaya. Gunakan imajinasi Anda untuk membuat skenario yang menarik. Pastikan \`negative_prompt\` diisi dengan nilai default yang baik seperti 'low quality, blurry, watermark, signature, text, noisy, deformed, bad anatomy, out of frame'.`;

    const parts: Part[] = [];
    if (imageBase64) {
        const mimeType = imageBase64.split(';')[0].split(':')[1];
        const data = imageBase64.split(',')[1];
        parts.push({ inlineData: { mimeType, data } });
        parts.push({ text: `Analisis gambar ini dan kembangkan ide prompt berikut menjadi detail lengkap: "${idea}"` });
    } else {
        parts.push({ text: `Kembangkan ide prompt berikut menjadi detail lengkap: "${idea}"` });
    }
    
    const request: GenerateContentParameters = {
        model: "gemini-2.5-flash",
        contents: { parts },
        config: {
            systemInstruction,
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    };

    const response = await ai.models.generateContent(request);
    const jsonString = response.text.trim();
    
    try {
        const parsedJson = JSON.parse(jsonString);
        return parsedJson as PromptData;
    } catch (e) {
        console.error("Gagal mem-parsing JSON dari Gemini:", jsonString);
        throw new Error("Respons dari AI tidak dalam format JSON yang valid.");
    }
};

const finalJsonSchemaWithScenes = {
    type: Type.OBJECT,
    properties: {
        scenes: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    scene_number: { type: Type.INTEGER },
                    description: { type: Type.STRING },
                    speech: { type: Type.STRING, description: "Teks yang diucapkan oleh karakter, jika ada." },
                    quality: { type: Type.STRING },
                    negative_prompt: { type: Type.STRING },
                },
            }
        }
    }
};

const finalJsonSchemaNoScenes = {
    type: Type.OBJECT,
    properties: {
        title: { type: Type.STRING, description: "Judul kreatif untuk konsep video." },
        character_profile: {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING, description: "Deskripsi detail karakter utama, termasuk penampilan, pakaian, dan kepribadian." },
                origin: { type: Type.STRING, description: "Negara asal karakter." },
            },
        },
        narrative_arc: {
            type: Type.OBJECT,
            properties: {
                introduction: { type: Type.STRING, description: "Bagaimana karakter dan latar diperkenalkan di awal." },
                rising_action: { type: Type.STRING, description: "Peristiwa atau aksi kunci yang membangun cerita." },
                climax: { type: Type.STRING, description: "Momen puncak aksi atau emosi dalam cerita." },
                resolution: { type: Type.STRING, description: "Bagaimana cerita berakhir atau terselesaikan." },
            },
        },
        setting_and_mood: {
            type: Type.OBJECT,
            properties: {
                location: { type: Type.STRING, description: "Lokasi utama cerita." },
                time_of_day: { type: Type.STRING, description: "Waktu hari atau perubahannya." },
                atmosphere: { type: Type.STRING, description: "Suasana dan nuansa keseluruhan video." },
            },
        },
        cinematography_overview: {
            type: Type.OBJECT,
            properties: {
                camera_movement: { type: Type.STRING, description: "Ringkasan gerakan kamera yang digunakan." },
                lighting_style: { type: Type.STRING, description: "Gaya pencahayaan yang dominan." },
                video_style: { type: Type.STRING, description: "Gaya visual keseluruhan (misalnya, sinematik, anime, realistis)." },
            },
        },
        audio_design: {
            type: Type.OBJECT,
            properties: {
                sound_or_music: { type: Type.STRING, description: "Deskripsi efek suara atau musik latar." },
                dialogue: { type: Type.STRING, description: "Kalimat yang diucapkan, jika ada." },
            },
        },
        technical_parameters: {
            type: Type.OBJECT,
            properties: {
                quality: { type: Type.STRING },
                negative_prompt: { type: Type.STRING },
            },
        },
    },
};

type FinalPromptResult = {
  indonesian: string;
  englishWithScenes: string;
  englishJsonWithScenes: string;
  englishNoScenes: string;
  englishJsonNoScenes: string;
};

export const finalizeAndTranslatePrompt = async (promptData: PromptData): Promise<FinalPromptResult> => {
    // 1. Generate Indonesian Prompt (with scenes)
    const indonesianPromptSystemInstruction = `
      Anda adalah seorang penulis skenario video profesional. Berdasarkan data JSON berikut, buatlah sebuah prompt video yang sangat detail untuk Veo 3 dalam Bahasa Indonesia.
      Prompt harus terdiri dari 10 adegan (Scene 1, Scene 2, ..., Scene 10).
      Setiap adegan harus mengalir secara mulus dan berkelanjutan ke adegan berikutnya, menciptakan sebuah narasi visual yang koheren.
      Deskripsikan setiap adegan dengan kaya, mencakup subjek, aksi, ekspresi, lingkungan, gerakan kamera, pencahayaan, dan detail lainnya dari data yang diberikan.
      ATURAN SANGAT PENTING: Untuk menjaga konsistensi karakter, pastikan Anda menyebutkan kembali detail kunci penampilan karakter (pakaian, rambut, dll.) di setiap deskripsi adegan.
      Jika ada "kalimat yang diucapkan", masukkan ke dalam prompt dengan format [Ucapkan: "kalimatnya di sini"].
      Gabungkan semua adegan menjadi satu paragraf panjang tanpa jeda baris antar adegan.
      Data Prompt: ${JSON.stringify(promptData, null, 2)}
    `;

    const indonesianResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Buatkan prompt video berdasarkan data JSON yang saya berikan.",
        config: { systemInstruction: indonesianPromptSystemInstruction },
    });
    const indonesianPrompt = indonesianResponse.text.trim();

    // 2. Translate to English (with scenes)
    const translationSystemInstruction = `
      Anda adalah seorang penerjemah ahli dari Bahasa Indonesia ke Bahasa Inggris. Terjemahkan prompt video berikut.
      PENTING: JANGAN terjemahkan teks di dalam [Ucapkan: "..."], salin apa adanya.
      Pertahankan struktur adegan (Scene 1, Scene 2, dll.).
      Setelah setiap adegan, tambahkan parameter: "--quality ${promptData.kualitas_video} --negative_prompt ${promptData.negative_prompt}"
    `;

    const englishResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: indonesianPrompt,
        config: { systemInstruction: translationSystemInstruction },
    });
    const englishWithScenesPrompt = englishResponse.text.trim();

    // 3. Generate English JSON (with scenes)
    const jsonGenerationSystemInstruction = `
      Convert the following narrative video prompt into a JSON structure based on the provided schema. Extract each scene into the "scenes" array.
      For each scene, extract the description, speech (if any), quality, and negative prompt.
    `;
    
    const jsonResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: englishWithScenesPrompt,
        config: {
            systemInstruction: jsonGenerationSystemInstruction,
            responseMimeType: "application/json",
            responseSchema: finalJsonSchemaWithScenes,
        },
    });
    const englishJsonWithScenesPrompt = JSON.stringify(JSON.parse(jsonResponse.text.trim()), null, 2);

    // 4. Generate English Prompt (no scenes, DETAILED)
    const noScenesSystemInstruction = `
      DO NOT SUMMARIZE. Your task is to synthesize the following multi-scene prompt into a single, cohesive, and VERY DETAILED narrative paragraph in English.
      Weave together all 10 scenes into a fluid story. Describe the character's complete journey, their actions, the evolution of their expressions, the detailed setting, and how the atmosphere changes over time.
      This should read like a complete short story description for a video, not a brief summary.
      Remove the "Scene 1", "Scene 2", etc., markers.
      Finally, append the technical parameters at the very end of the paragraph on a new line: "--quality ${promptData.kualitas_video} --negative_prompt ${promptData.negative_prompt}"
    `;

    const englishNoScenesResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: englishWithScenesPrompt,
      config: { systemInstruction: noScenesSystemInstruction },
    });
    const englishNoScenesPrompt = englishNoScenesResponse.text.trim();

    // 5. Generate English JSON (no scenes, DETAILED)
    const noScenesJsonSystemInstruction = `
      Analyze the following detailed narrative video prompt. Your task is to meticulously extract and synthesize the information to populate EVERY field in the provided complex JSON schema.
      Be extremely thorough. For the narrative_arc, identify the different parts of the story (introduction, rising action, climax, resolution) from the text.
      For the character_profile, combine all descriptors into a coherent profile. Do the same for all other fields. Do not leave any field empty if the information can be inferred from the text.
    `;
    
    const englishJsonNoScenesResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: englishNoScenesPrompt,
      config: {
        systemInstruction: noScenesJsonSystemInstruction,
        responseMimeType: "application/json",
        responseSchema: finalJsonSchemaNoScenes,
      },
    });
    const englishJsonNoScenesPrompt = JSON.stringify(JSON.parse(englishJsonNoScenesResponse.text.trim()), null, 2);

    return { 
      indonesian: indonesianPrompt, 
      englishWithScenes: englishWithScenesPrompt, 
      englishJsonWithScenes: englishJsonWithScenesPrompt,
      englishNoScenes: englishNoScenesPrompt,
      englishJsonNoScenes: englishJsonNoScenesPrompt
    };
};