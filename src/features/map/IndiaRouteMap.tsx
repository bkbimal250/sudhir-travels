'use client';

import * as React from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { MapHub } from '@/types/travel';
import { BRAND } from '@/data/brand';

interface IndiaRouteMapProps {
  hubs: MapHub[];
  activeHubId: string;
  onSelectHub: (hubId: string) => void;
}

export default function IndiaRouteMap({
  hubs,
  activeHubId,
  onSelectHub,
}: IndiaRouteMapProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const markersRef = React.useRef<Map<string, L.CircleMarker>>(new Map());
  const onSelectHubRef = React.useRef(onSelectHub);

  React.useEffect(() => {
    onSelectHubRef.current = onSelectHub;
  }, [onSelectHub]);

  React.useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [23.8, 81.5],
      zoom: 5,
      minZoom: 4,
      maxZoom: 10,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const hqCoords: [number, number] = [
      BRAND.headquarters.coordinates.lat,
      BRAND.headquarters.coordinates.lng,
    ];

    // Draw domestic route arcs from Ranchi HQ to regional Indian hubs
    hubs.forEach((hub) => {
      if (hub.role !== 'Headquarters') {
        L.polyline(
          [hqCoords, [hub.coordinates.lat, hub.coordinates.lng]],
          {
            color: '#B85C38',
            weight: 1.75,
            opacity: 0.65,
            dashArray: '5 6',
          }
        ).addTo(map);
      }

      const isHq = hub.role === 'Headquarters';
      const marker = L.circleMarker(
        [hub.coordinates.lat, hub.coordinates.lng],
        {
          radius: isHq ? 9 : 7,
          color: isHq ? '#123C32' : '#172521',
          weight: 2,
          fillColor: isHq ? '#E69A35' : '#123C32',
          fillOpacity: 0.95,
        }
      ).addTo(map);

      marker.bindTooltip(`${hub.name} (${hub.state})`, {
        direction: 'top',
        offset: [0, -6],
      });

      marker.on('click', () => {
        onSelectHubRef.current(hub.id);
      });

      markersRef.current.set(hub.id, marker);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
    };
  }, [hubs]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const targetHub = hubs.find((h) => h.id === activeHubId);
    if (targetHub) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        map.setView([targetHub.coordinates.lat, targetHub.coordinates.lng], 6, {
          animate: false,
        });
      } else {
        map.flyTo([targetHub.coordinates.lat, targetHub.coordinates.lng], 6, {
          duration: 0.7,
        });
      }
    }

    markersRef.current.forEach((marker, id) => {
      const isSelected = id === activeHubId;
      const isHq = id === 'hub-ranchi';
      marker.setStyle({
        radius: isSelected ? 10 : isHq ? 9 : 7,
        fillColor: isSelected ? '#E69A35' : isHq ? '#B85C38' : '#123C32',
        color: isSelected ? '#172521' : '#FFFFFF',
      });
    });
  }, [activeHubId, hubs]);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive OpenStreetMap of India domestic departure routes from Ranchi"
      className="h-[380px] sm:h-[440px] w-full rounded-lg border border-border overflow-hidden z-0"
    />
  );
}
