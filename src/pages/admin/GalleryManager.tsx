"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, GalleryImage } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { showSuccess } from '@/utils/toast';
import { Plus, Trash2, X, Camera } from 'lucide-react';

const GalleryManager = () => {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newImage, setNewImage] = useState<Partial<GalleryImage>>({
    url: '', caption: '', category: 'Clinic'
  });

  useEffect(() => {
    setGallery(contentService.getGallery());
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const imageToAdd = {
      ...newImage,
      id: Math.random().toString(36).substr(2, 9)
    } as GalleryImage;
    
    contentService.saveGalleryImage(imageToAdd);
    setGallery(contentService.getGallery());
    setIsAdding(false);
    setNewImage({ url: '', caption: '', category: 'Clinic' });
    showSuccess("Image added to gallery.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Remove this image?")) {
      contentService.deleteGalleryImage(id);
      setGallery(contentService.getGallery());
      showSuccess("Image removed.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Studio Gallery</h1>
            <p className="text-slate-500">Manage photos of the clinic and technology.</p>
          </div>
          <Button onClick={() => setIsAdding(true)} className="bg-slate-900 rounded-xl h-12 px-6">
            <Plus size={18} className="mr-2" /> Add Photo
          </Button>
        </div>

        {isAdding && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Add New Photo</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleAdd} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Image URL</label>
                  <Input value={newImage.url} onChange={(e) => setNewImage({...newImage, url: e.target.value})} placeholder="https://..." required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Category</label>
                  <Input value={newImage.category} onChange={(e) => setNewImage({...newImage, category: e.target.value})} placeholder="e.g. Clinic, Tech" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Caption</label>
                <Input value={newImage.caption} onChange={(e) => setNewImage({...newImage, caption: e.target.value})} placeholder="Brief description..." required />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Add to Gallery</Button>
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {gallery.map((img) => (
            <div key={img.id} className="bg-white p-4 rounded-[24px] border border-slate-100 shadow-sm group relative">
              <div className="aspect-square rounded-xl overflow-hidden mb-4">
                <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">{img.caption}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">{img.category}</p>
              <button 
                onClick={() => handleDelete(img.id)}
                className="absolute top-6 right-6 w-8 h-8 bg-rose-500 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {gallery.length === 0 && (
            <div className="col-span-full text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
              <Camera className="mx-auto text-slate-200 mb-4" size={48} />
              <h3 className="text-lg font-bold text-slate-900">Gallery is empty</h3>
              <p className="text-slate-500">Start adding photos of your studio.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default GalleryManager;