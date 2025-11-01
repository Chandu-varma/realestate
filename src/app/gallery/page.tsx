'use client';

import { useState } from 'react';
import Image from 'next/image';
import PageHeader from '@/components/common/PageHeader';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Card } from '@/components/ui/card';

const galleryImageIds = [
    "gallery-1", "gallery-2", "gallery-3", "gallery-4",
    "gallery-5", "gallery-6", "gallery-7", "gallery-8",
    "gallery-9", "gallery-10", "gallery-11", "gallery-12"
];

export default function GalleryPage() {
    const galleryImages = galleryImageIds.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <div>
            <PageHeader
                title="Project Gallery"
                subtitle="A glimpse into the quality and development of SkyView Estates projects."
            />
            <div className="container mx-auto px-4 py-16 lg:py-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {galleryImages.map((image) => (
                        <Card 
                            key={image.id}
                            className="overflow-hidden group cursor-pointer"
                            onClick={() => setSelectedImage(image.imageUrl)}
                        >
                            <Image
                                src={image.imageUrl}
                                alt={image.imageHint || 'Gallery image'}
                                width={400}
                                height={300}
                                className="w-full h-auto object-cover aspect-video transition-transform duration-300 group-hover:scale-110"
                                data-ai-hint={image.imageHint}
                            />
                        </Card>
                    ))}
                </div>
            </div>

            <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
                <DialogContent className="max-w-4xl p-0">
                    {selectedImage && (
                        <Image
                            src={selectedImage}
                            alt="Selected gallery image"
                            width={1200}
                            height={800}
                            className="w-full h-auto object-contain rounded-lg"
                        />
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
