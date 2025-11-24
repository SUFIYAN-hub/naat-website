import { createClient } from '@supabase/supabase-js';

// Regular client for reads
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Admin client for uploads (bypasses RLS)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const STORAGE_URL = process.env.NEXT_PUBLIC_SUPABASE_STORAGE_URL;

// Upload audio file - USE ADMIN CLIENT
export async function uploadAudioFile(file: File, filename: string): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop();
    const filePath = `${filename}.${fileExt}`;

    const { data, error } = await supabaseAdmin.storage  // Changed to supabaseAdmin
      .from('naats-audio')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Error uploading audio:', error);
      return null;
    }

    return `${STORAGE_URL}/naats-audio/${data.path}`;
  } catch (error) {
    console.error('Error uploading audio:', error);
    return null;
  }
}

// Upload image file - USE ADMIN CLIENT
export async function uploadImageFile(file: File, filename: string): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop();
    const filePath = `${filename}.${fileExt}`;

    const { data, error } = await supabaseAdmin.storage  // Changed to supabaseAdmin
      .from('naats-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (error) {
      console.error('Error uploading image:', error);
      return null;
    }

    return `${STORAGE_URL}/naats-images/${data.path}`;
  } catch (error) {
    console.error('Error uploading image:', error);
    return null;
  }
}

// Rest of the functions remain the same...
export async function deleteAudioFile(filePath: string): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin.storage
      .from('naats-audio')
      .remove([filePath]);

    if (error) {
      console.error('Error deleting audio:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error deleting audio:', error);
    return false;
  }
}

export async function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.onloadedmetadata = () => {
      resolve(Math.floor(audio.duration));
    };
    audio.src = URL.createObjectURL(file);
  });
}