'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { divIcon, type LeafletEvent } from 'leaflet';
import axiosInstance from '@/lib/axios';

interface AddressMapProps {
    latitude?: number;
    longitude?: number;
    onLocationSelected: (location: {
        latitude: number;
        longitude: number;
        address: string;
        province?: string;
        city?: string;
        postalCode?: string;
        houseNumber?: string;
    }) => void;
}

function MapSizeFixer() {
    const map = useMap();
    useEffect(() => {
        const timeout = window.setTimeout(() => map.invalidateSize(), 100);
        return () => window.clearTimeout(timeout);
    }, [map]);
    return null;
}

function MapCenter({ latitude, longitude, zoom }: { latitude: number; longitude: number; zoom?: number }) {
    const map = useMap();
    useEffect(() => {
        map.setView([latitude, longitude], zoom ?? map.getZoom());
    }, [latitude, longitude, map, zoom]);
    return null;
}

export default function AddressMap({ latitude, longitude, onLocationSelected }: AddressMapProps) {
    const [isMounted, setIsMounted] = useState(false);
    const [position, setPosition] = useState<[number, number]>(
        typeof latitude === 'number' && typeof longitude === 'number'
            ? [latitude, longitude]
            : [35.6892, 51.3890],
    );
    const [loading, setLoading] = useState(false);
    const [gettingLocation, setGettingLocation] = useState(false);
    const [locationError, setLocationError] = useState('');
    const [mapZoom, setMapZoom] = useState(13);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (typeof latitude === 'number' && typeof longitude === 'number') {
            setPosition([latitude, longitude]);
        }
    }, [latitude, longitude]);

    const markerIcon = useMemo(
        () =>
            divIcon({
                className: 'address-map-marker',
                html: '<div style="width:28px;height:28px;border-radius:50% 50% 50% 0;background:#2563eb;border:3px solid white;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,.35)"></div>',
                iconSize: [28, 28],
                iconAnchor: [14, 28],
            }),
        [],
    );

    const resolveAddress = async (lat: number, lon: number) => {
        setLoading(true);
        try {
            const response = await axiosInstance.get('/api/geocoding/reverse', {
                params: { lat, lon },
            });
            const data = response.data as {
                display_name?: string;
                address?: Record<string, string>;
            };
            const address = data.address;
            onLocationSelected({
                latitude: lat,
                longitude: lon,
                address: data.display_name || '',
                province: address?.state || address?.province,
                city: address?.city || address?.town || address?.county,
                postalCode: address?.postcode,
                houseNumber: address?.house_number,
            });
        } finally {
            setLoading(false);
        }
    };

    function MapEvents() {
        useMapEvents({
            click(event) {
                const nextPosition: [number, number] = [event.latlng.lat, event.latlng.lng];
                setPosition(nextPosition);
                void resolveAddress(nextPosition[0], nextPosition[1]);
            },
        });
        return null;
    }

    const handleDragEnd = (event: LeafletEvent) => {
        const target = event.target as { getLatLng: () => { lat: number; lng: number } };
        const latLng = target.getLatLng();
        const nextPosition: [number, number] = [latLng.lat, latLng.lng];
        setPosition(nextPosition);
        void resolveAddress(nextPosition[0], nextPosition[1]);
    };

    const useDeviceLocation = () => {
        setLocationError('');
        if (!navigator.geolocation) {
            setLocationError('مرورگر شما موقعیت جغرافیایی را پشتیبانی نمی‌کند.');
            return;
        }

        setGettingLocation(true);
        navigator.geolocation.getCurrentPosition(
            positionResult => {
                const nextPosition: [number, number] = [
                    positionResult.coords.latitude,
                    positionResult.coords.longitude,
                ];
                setPosition(nextPosition);
                setMapZoom(17);
                setGettingLocation(false);
                void resolveAddress(nextPosition[0], nextPosition[1]);
            },
            error => {
                setGettingLocation(false);
                if (error.code === error.PERMISSION_DENIED) {
                    setLocationError('اجازه دسترسی به موقعیت داده نشده است. دسترسی را از تنظیمات مرورگر فعال کنید.');
                } else if (error.code === error.TIMEOUT) {
                    setLocationError('دریافت موقعیت زمان‌بر شد؛ دوباره تلاش کنید.');
                } else {
                    setLocationError('موقعیت دقیق در دسترس نیست. روی نقشه یا نشانگر تنظیم کنید.');
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            },
        );
    };

    return (
        <div className='relative'>
            <button
                type='button'
                onClick={useDeviceLocation}
                disabled={gettingLocation}
                className='mb-3 rounded-md border border-primary px-3 py-2 text-sm font-medium text-primary disabled:cursor-not-allowed disabled:opacity-60'
            >
                {gettingLocation ? 'در حال دریافت موقعیت...' : 'استفاده از موقعیت فعلی دستگاه'}
            </button>
            {locationError && (
                <div role='alert' className='mb-3 text-sm text-destructive'>{locationError}</div>
            )}
            {isMounted ? (
                <MapContainer
                    center={position}
                    zoom={13}
                    scrollWheelZoom
                    className='h-72 min-h-72 w-full rounded-lg border'
                >
                    <TileLayer
                        attribution='&copy; OpenStreetMap contributors'
                        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                    />
                    <Marker
                        position={position}
                        icon={markerIcon}
                        draggable
                        eventHandlers={{ dragend: handleDragEnd }}
                    />
                    <MapEvents />
                    <MapSizeFixer />
                    <MapCenter latitude={position[0]} longitude={position[1]} zoom={mapZoom} />
                </MapContainer>
            ) : (
                <div className='h-72 min-h-72 w-full animate-pulse rounded-lg border bg-muted' />
            )}
            {loading && (
                <div className='absolute inset-x-0 bottom-3 mx-auto w-fit rounded-md bg-background px-3 py-1 text-xs shadow'>
                    در حال یافتن آدرس...
                </div>
            )}
            <div className='mt-2 text-xs text-muted-foreground'>
                نقشه و داده‌های مکانی: © OpenStreetMap contributors
            </div>
        </div>
    );
}
