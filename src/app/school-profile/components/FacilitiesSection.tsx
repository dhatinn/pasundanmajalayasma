'use client';

import { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { facilityService } from '@/lib/facilityService';

interface DBFacility {
  id: string;
  name: string;
  description: string;
  type: string;
  condition: string;
  image_url?: string;
  location: string;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

interface Facility {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
  features: string[];
  icon: string;
}

interface FacilitiesSectionProps {
  className?: string;
}

export default function FacilitiesSection({ className = '' }: FacilitiesSectionProps) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFacility, setSelectedFacility] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  // Map tipe sarana ke icon
  const getIconByType = (type: string): string => {
    const iconMap: { [key: string]: string } = {
      'Classroom': 'BuildingOfficeIcon',
      'Laboratory': 'BeakerIcon',
      'Library': 'BookOpenIcon',
      'Sports': 'TrophyIcon',
      'Canteen': 'ShoppingCartIcon',
      'Prayer Room': 'HeartIcon',
      'Other': 'CubeIcon'
    };
    return iconMap[type] || 'BuildingOfficeIcon';
  };

  // Konversi DB Facility ke Facility format
  const transformFacility = (dbFacility: DBFacility): Facility => {
    return {
      id: dbFacility.id,
      name: dbFacility.name,
      description: dbFacility.description,
      image: dbFacility.image_url || 'https://images.unsplash.com/photo-1560264357-8d9766c54e5e',
      alt: `${dbFacility.name} - ${dbFacility.location}`,
      features: [
        `Tipe: ${dbFacility.type}`,
        `Kondisi: ${dbFacility.condition}`,
        `Lokasi: ${dbFacility.location}`,
        `Status: ${dbFacility.is_published ? 'Aktif' : 'Nonaktif'}`
      ],
      icon: getIconByType(dbFacility.type)
    };
  };

  // Load facilities dari database
  const loadFacilities = useCallback(async () => {
    try {
      console.log('🔄 Loading facilities from database...');
      setLoading(true);
      
      const result = await facilityService.getFacilities(false); // Hanya published
      
      if (result.success && result.data) {
        console.log('✅ Facilities loaded:', result.data.length, 'items');
        const transformedFacilities = result.data.map(transformFacility);
        setFacilities(transformedFacilities);
        
        // Reset selected facility jika melebihi array length
        if (selectedFacility >= transformedFacilities.length) {
          setSelectedFacility(0);
        }
      } else {
        console.warn('⚠️ No facilities found');
        setFacilities([]);
      }
    } catch (error) {
      console.error('❌ Error loading facilities:', error);
      setFacilities([]);
    } finally {
      setLoading(false);
    }
  }, [selectedFacility]);

  // Initial load
  useEffect(() => {
    if (isHydrated) {
      loadFacilities();
    }
  }, [isHydrated, loadFacilities]);

  const handleFacilityChange = (index: number) => {
    if (isHydrated) {
      setSelectedFacility(index);
    }
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-24 bg-background ${className}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
              Fasilitas Sekolah
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Fasilitas modern yang mendukung proses pembelajaran optimal
            </p>
          </div>
          <div className="h-96 flex items-center justify-center bg-white rounded-xl">
            <div className="text-text-secondary">🔄 Memuat fasilitas dari database...</div>
          </div>
        </div>
      </section>
    );
  }

  if (loading || facilities.length === 0) {
    return (
      <section className={`py-16 lg:py-24 bg-background ${className}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
              Fasilitas Sekolah
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Fasilitas modern yang mendukung proses pembelajaran optimal
            </p>
          </div>
          <div className="h-96 flex items-center justify-center bg-white rounded-xl">
            <div className="text-center">
              <div className="text-text-secondary mb-2">
                {loading ? '🔄 Memuat...' : '📭 Belum ada fasilitas yang dipublikasikan'}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-headline font-bold text-primary mb-4">
            Fasilitas Sekolah
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Fasilitas modern yang mendukung proses pembelajaran optimal
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-3">
            {facilities.map((facility, index) =>
            <button
              key={index}
              onClick={() => handleFacilityChange(index)}
              className={`w-full text-left p-4 rounded-lg transition-smooth ${
              selectedFacility === index ?
              'bg-primary text-white shadow-elevation-md' :
              'bg-white text-text-primary hover:bg-surface'}`
              }>

                <div className="flex items-center space-x-3">
                  <Icon
                  name={facility.icon as any}
                  size={24}
                  variant="outline"
                  className={selectedFacility === index ? 'text-white' : 'text-primary'} />

                  <span className="font-semibold">{facility.name}</span>
                </div>
              </button>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-elevation-lg overflow-hidden">
              <div className="relative h-80 overflow-hidden bg-gray-100">
                {facilities[selectedFacility]?.image ? (
                  <AppImage
                    src={facilities[selectedFacility].image}
                    alt={facilities[selectedFacility].alt}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <div>📷 Gambar tidak tersedia</div>
                  </div>
                )}
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-primary mb-3">
                  {facilities[selectedFacility]?.name}
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {facilities[selectedFacility]?.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {facilities[selectedFacility]?.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Icon name="CheckCircleIcon" size={20} variant="solid" className="text-success flex-shrink-0" />
                      <span className="text-sm text-text-primary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}