'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
  activity: string;
}

interface ActivityGalleryProps {
  images: GalleryImage[];
}

export default function ActivityGallery({ images }: ActivityGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'next' 
      ? (currentIndex + 1) % images.length 
      : (currentIndex - 1 + images.length) % images.length;
    
    setCurrentIndex(newIndex);
    setSelectedImage(images[newIndex]);
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            onClick={() => openLightbox(image, index)}
            className="relative aspect-square rounded-lg overflow-hidden cursor-pointer group"
          >
            <AppImage
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-xs font-medium line-clamp-2">
                  {image.caption}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-smooth"
            aria-label="Close gallery"
          >
            <Icon name="XMarkIcon" size={24} variant="outline" className="text-white" />
          </button>

          <button
            onClick={() => navigateImage('prev')}
            className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-smooth"
            aria-label="Previous image"
          >
            <Icon name="ChevronLeftIcon" size={24} variant="outline" className="text-white" />
          </button>

          <button
            onClick={() => navigateImage('next')}
            className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-smooth"
            aria-label="Next image"
          >
            <Icon name="ChevronRightIcon" size={24} variant="outline" className="text-white" />
          </button>

          <div className="max-w-5xl max-h-[90vh] mx-4">
            <AppImage
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <div className="mt-4 text-center">
              <p className="text-white text-sm font-medium mb-1">{selectedImage.caption}</p>
              <p className="text-white/70 text-xs">{selectedImage.activity}</p>
              <p className="text-white/50 text-xs mt-2">
                {currentIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}