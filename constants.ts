
import { PromptData } from './types';

export const INITIAL_PROMPT_DATA: PromptData = {
  ide_prompt: '',
  subjek: '',
  usia: '',
  warna_kulit: '',
  wajah: '',
  rambut: '',
  pakaian: '',
  asal: '',
  asesoris: '',
  aksi: '',
  ekspresi: '',
  tempat: '',
  waktu: '',
  gerakan_kamera: '',
  pencahayaan: '',
  gaya_video: '',
  kualitas_video: '',
  suasana_video: '',
  suara_atau_musik: '',
  kalimat_yang_diucapkan: '',
  detail_tambahan: '',
  negative_prompt: 'low quality, blurry, watermark, signature, text, noisy, deformed, bad anatomy, out of frame',
};

type PromptField = {
  id: keyof PromptData;
  label: string;
  color: string;
};

export const PROMPT_FIELDS: PromptField[] = [
  { id: 'ide_prompt', label: 'Ide Prompt', color: 'bg-pink-200/80' },
  { id: 'subjek', label: 'Subjek', color: 'bg-blue-200/80' },
  { id: 'usia', label: 'Usia', color: 'bg-purple-200/80' },
  { id: 'warna_kulit', label: 'Warna Kulit', color: 'bg-teal-200/80' },
  { id: 'wajah', label: 'Wajah', color: 'bg-pink-200/80' },
  { id: 'rambut', label: 'Rambut', color: 'bg-blue-200/80' },
  { id: 'pakaian', label: 'Pakaian', color: 'bg-purple-200/80' },
  { id: 'asal', label: 'Asal (Negara)', color: 'bg-teal-200/80' },
  { id: 'asesoris', label: 'Asesoris', color: 'bg-pink-200/80' },
  { id: 'aksi', label: 'Aksi', color: 'bg-blue-200/80' },
  { id: 'ekspresi', label: 'Ekspresi', color: 'bg-purple-200/80' },
  { id: 'tempat', label: 'Tempat', color: 'bg-teal-200/80' },
  { id: 'waktu', label: 'Waktu', color: 'bg-pink-200/80' },
  { id: 'gerakan_kamera', label: 'Gerakan Kamera', color: 'bg-blue-200/80' },
  { id: 'pencahayaan', label: 'Pencahayaan', color: 'bg-purple-200/80' },
  { id: 'gaya_video', label: 'Gaya Video', color: 'bg-teal-200/80' },
  { id: 'kualitas_video', label: 'Kualitas Video', color: 'bg-pink-200/80' },
  { id: 'suasana_video', label: 'Suasana Video', color: 'bg-blue-200/80' },
  { id: 'suara_atau_musik', label: 'Suara atau Musik', color: 'bg-purple-200/80' },
  { id: 'kalimat_yang_diucapkan', label: 'Kalimat yang Diucapkan', color: 'bg-teal-200/80' },
  { id: 'detail_tambahan', label: 'Detail Tambahan', color: 'bg-pink-200/80' },
  { id: 'negative_prompt', label: 'Negative Prompt', color: 'bg-blue-200/80' },
];
