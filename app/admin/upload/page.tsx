"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Upload, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import {
  uploadAudioFile,
  uploadImageFile,
  getAudioDuration,
} from "@/lib/api/storage";
import AdminAuth from './AdminAuth';

export default function UploadPage() {
  const [loading, setLoading] = useState(false);
  const [artists, setArtists] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    titleUrdu: "",
    artistId: "",
    categoryId: "",
    language: "Urdu",
    description: "",
    isFeatured: false,
  });

  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Load artists and categories
  useEffect(() => {
    loadArtistsAndCategories();
  }, []);

  const loadArtistsAndCategories = async () => {
    const { data: artistsData } = await supabase
      .from("naat_khawan")
      .select("*")
      .order("name");

    const { data: categoriesData } = await supabase
      .from("categories")
      .select("*")
      .order("display_order");

    setArtists(artistsData || []);
    setCategories(categoriesData || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!audioFile) {
      alert("Please select an audio file!");
      return;
    }

    setLoading(true);

    try {
      // 1. Upload audio file
      const slug = formData.title.toLowerCase().replace(/\s+/g, "-");
      const audioUrl = await uploadAudioFile(
        audioFile,
        `${slug}-${Date.now()}`
      );

      if (!audioUrl) {
        alert("Failed to upload audio file");
        setLoading(false);
        return;
      }

      // 2. Upload image if provided
      let imageUrl = "/images/backgrounds/kaaba.jpg"; // default
      if (imageFile) {
        const uploadedImageUrl = await uploadImageFile(
          imageFile,
          `${slug}-thumb-${Date.now()}`
        );
        if (uploadedImageUrl) imageUrl = uploadedImageUrl;
      }

      // 3. Get audio duration
      const duration = await getAudioDuration(audioFile);

      // 4. Insert into database using API route
      const response = await fetch("/api/upload-naat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          title_urdu: formData.titleUrdu || null,
          naat_khawan_id: formData.artistId,
          category_id: formData.categoryId,
          audio_url: audioUrl,
          thumbnail_url: imageUrl,
          duration: duration,
          language: formData.language,
          description: formData.description || null,
          is_featured: formData.isFeatured,
          slug: slug,
          file_size: audioFile.size,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error("Error inserting naat:", result.error);
        alert("Failed to save naat data");
      } else {
        alert("Naat uploaded successfully! 🎉");

        // Reset form
        setFormData({
          title: "",
          titleUrdu: "",
          artistId: "",
          categoryId: "",
          language: "Urdu",
          description: "",
          isFeatured: false,
        });

        setAudioFile(null);
        setImageFile(null);
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("An error occurred during upload");
    }

    setLoading(false);
  };

  return (
    <AdminAuth>
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <Card className="p-8">
          <h1 className="text-3xl font-bold text-islamic-green mb-2">
            Upload New Naat
          </h1>
          <p className="text-gray-600 mb-8">
            Add a new naat to your collection
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Title (English) *
              </label>
              <Input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g., Mustafa Jaan-e-Rehmat"
              />
            </div>

            {/* Title Urdu */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Title (Urdu)
              </label>
              <Input
                type="text"
                value={formData.titleUrdu}
                onChange={(e) =>
                  setFormData({ ...formData, titleUrdu: e.target.value })
                }
                placeholder="مصطفٰی جانِ رحمت"
                className="font-urdu text-right"
              />
            </div>

            {/* Artist */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Naat Khawan *
              </label>
              <select
                required
                value={formData.artistId}
                onChange={(e) =>
                  setFormData({ ...formData, artistId: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-islamic-green"
              >
                <option value="">Select Artist</option>
                {artists.map((artist) => (
                  <option key={artist.id} value={artist.id}>
                    {artist.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Category *
              </label>
              <select
                required
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({ ...formData, categoryId: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-islamic-green"
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Language */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Language *
              </label>
              <select
                required
                value={formData.language}
                onChange={(e) =>
                  setFormData({ ...formData, language: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-islamic-green"
              >
                <option value="Urdu">Urdu</option>
                <option value="Arabic">Arabic</option>
                <option value="English">English</option>
                <option value="Punjabi">Punjabi</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Brief description of the naat..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-islamic-green h-24"
              />
            </div>

            {/* Audio File */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Audio File (MP3) *
              </label>
              <Input
                type="file"
                accept="audio/mp3,audio/mpeg"
                required
                onChange={(e) => setAudioFile(e.target.files?.[0] || null)}
                className="cursor-pointer"
              />
              {audioFile && (
                <p className="text-sm text-gray-600 mt-1">
                  Selected: {audioFile.name} (
                  {(audioFile.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
            </div>

            {/* Thumbnail Image */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Thumbnail Image (Optional)
              </label>
              <Input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="cursor-pointer"
              />
              {imageFile && (
                <p className="text-sm text-gray-600 mt-1">
                  Selected: {imageFile.name}
                </p>
              )}
            </div>

            {/* Featured Checkbox */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="featured"
                checked={formData.isFeatured}
                onChange={(e) =>
                  setFormData({ ...formData, isFeatured: e.target.checked })
                }
                className="w-4 h-4 text-islamic-green border-gray-300 rounded focus:ring-islamic-green"
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Mark as Featured
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-islamic-green hover:bg-islamic-green-dark text-white py-6 text-lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Naat
                </>
              )}
            </Button>
          </form>
        </Card>

        {/* Instructions */}
        <Card className="p-6 mt-6 bg-blue-50">
          <h3 className="font-bold text-lg mb-2">📝 Upload Instructions:</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Audio files should be in MP3 format</li>
            <li>• Recommended audio bitrate: 128-192 kbps</li>
            <li>• Maximum file size: 100 MB</li>
            <li>• Thumbnail images should be at least 500x500 pixels</li>
            <li>• Use clear, high-quality recordings</li>
            <li>• Fill in Urdu title for better presentation</li>
          </ul>
        </Card>
      </div>
    </div>
    </AdminAuth>
  );
}
