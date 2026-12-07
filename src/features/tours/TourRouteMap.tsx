'use client';

import * as React from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Maximize2 } from 'lucide-react';
import type {
  EnrichedRouteStop,
  SchematicRouteSegment,
} from '@/lib/tour-details-adapters';

interface TourRouteMapProps {
  stops: EnrichedRouteStop[];
  segments: SchematicRouteSegment[];
  activeStopOrder?: number;
  onSelectStop?: (order: number) => void;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function createNumberedMarkerIcon(
  stop: EnrichedRouteStop,
  isSelected: boolean
): L.DivIcon {
  const isDeparture = stop.role === 'Departure Hub';
  const isJoining = stop.role === 'Joining Point';

  let bg = '#123C32';
  let fg = '#FFFFFF';
  let ring = '#FFFFFF';

  if (isDeparture) {
    bg = '#E69A35';
    fg = '#172521';
    ring = '#123C32';
  } else if (isJoining || stop.isReturnLocation) {
    bg = '#1D5E4F';
    fg = '#FFFFFF';
    ring = '#F4F1EA';
  }

  if (isSelected) {
    ring = '#E69A35';
  }

  const size = isSelected ? 32 : 26;
  const html = `
    <div style="
      width:${size}px;
      height:${size}px;
      border-radius:9999px;
      background:${bg};
      color:${fg};
      border:2.5px solid ${ring};
      box-shadow:0 2px 6px rgba(0,0,0,0.35);
      display:flex;
      align-items:center;
      justify-content:center;
      font-family:var(--font-sans),system-ui,sans-serif;
      font-size:${isSelected ? '13px' : '11px'};
      font-weight:700;
      line-height:1;
    ">${stop.order}</div>
  `;

  return L.divIcon({
    html,
    className: 'tour-numbered-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  });
}

function buildPopupHtml(stop: EnrichedRouteStop): string {
  const landmarksMarkup =
    stop.landmarks.length > 0
      ? `<div style="margin-top:6px;font-size:11px;color:#41504B;"><strong>Highlights / Hubs:</strong> ${escapeHtml(
          stop.landmarks.join(', ')
        )}</div>`
      : '';

  const returnLine = stop.isReturnLocation
    ? `<div style="margin-top:4px;font-size:11px;font-weight:600;color:#B85C38;">Return Drop-off Hub Included</div>`
    : '';

  return `
    <div style="min-width:190px;max-width:240px;font-family:var(--font-sans),system-ui,sans-serif;color:#172521;line-height:1.4;">
      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#123C32;">
        Stop ${stop.order} · ${escapeHtml(stop.popupRoleLabel)}
      </div>
      <div style="font-size:14px;font-weight:700;margin-top:2px;">
        ${escapeHtml(stop.city)}, ${escapeHtml(stop.state)}
      </div>
      ${returnLine}
      ${landmarksMarkup}
      <div style="margin-top:6px;font-size:10px;color:#5E6B66;">
        Coords: ${stop.coordinates.lat.toFixed(2)}°N, ${stop.coordinates.lng.toFixed(2)}°E
      </div>
    </div>
  `;
}

export default function TourRouteMap({
  stops,
  segments,
  activeStopOrder,
  onSelectStop,
}: TourRouteMapProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const markersRef = React.useRef<Map<number, L.Marker>>(new Map());
  const boundsRef = React.useRef<L.LatLngBounds | null>(null);
  const onSelectStopRef = React.useRef(onSelectStop);

  React.useEffect(() => {
    onSelectStopRef.current = onSelectStop;
  }, [onSelectStop]);

  React.useEffect(() => {
    if (!containerRef.current || mapRef.current || stops.length === 0) return;

    const firstStop = stops[0]!;
    const map = L.map(containerRef.current, {
      center: [firstStop.coordinates.lat, firstStop.coordinates.lng],
      zoom: stops.length === 1 ? 5 : 6,
      minZoom: 4,
      maxZoom: 12,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Draw schematic segments distinguished by proposed transport mode
    segments.forEach((seg) => {
      const style =
        seg.mode === 'ferry'
          ? {
              color: '#0284C7',
              weight: 2.75,
              opacity: 0.9,
              dashArray: '3 7',
            }
          : seg.mode === 'air-rail'
            ? {
                color: '#4F46E5',
                weight: 2.25,
                opacity: 0.85,
                dashArray: '5 8',
              }
            : {
                color: '#B85C38',
                weight: 2.75,
                opacity: 0.88,
                dashArray: '8 5',
              };

      const line = L.polyline(
        [
          [seg.from.coordinates.lat, seg.from.coordinates.lng],
          [seg.to.coordinates.lat, seg.to.coordinates.lng],
        ],
        style
      ).addTo(map);

      line.bindTooltip(`${seg.from.city} → ${seg.to.city}: ${seg.modeLabel}`, {
        sticky: true,
      });
    });

    const allCoords: L.LatLngExpression[] = stops.map((s) => [
      s.coordinates.lat,
      s.coordinates.lng,
    ]);

    stops.forEach((stop) => {
      const marker = L.marker([stop.coordinates.lat, stop.coordinates.lng], {
        icon: createNumberedMarkerIcon(stop, false),
        title: `${stop.order}. ${stop.city}, ${stop.state}`,
      }).addTo(map);

      marker.bindPopup(buildPopupHtml(stop));
      marker.on('click', () => {
        onSelectStopRef.current?.(stop.order);
      });

      markersRef.current.set(stop.order, marker);
    });

    if (allCoords.length > 1) {
      const bounds = L.latLngBounds(allCoords);
      boundsRef.current = bounds;
      map.fitBounds(bounds, { padding: [44, 44], maxZoom: 7 });
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current.clear();
      boundsRef.current = null;
    };
  }, [stops, segments]);

  // Update active marker highlight + open popup on stop selection
  React.useEffect(() => {
    const map = mapRef.current;
    if (!map || !activeStopOrder) return;

    const target = stops.find((s) => s.order === activeStopOrder);
    if (target) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        map.setView([target.coordinates.lat, target.coordinates.lng], 7, {
          animate: false,
        });
      } else {
        map.flyTo([target.coordinates.lat, target.coordinates.lng], 7, {
          duration: 0.55,
        });
      }
    }

    markersRef.current.forEach((marker, order) => {
      const stop = stops.find((s) => s.order === order);
      if (!stop) return;
      const isSelected = order === activeStopOrder;
      marker.setIcon(createNumberedMarkerIcon(stop, isSelected));
      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [activeStopOrder, stops]);

  const handleFitBounds = () => {
    const map = mapRef.current;
    const bounds = boundsRef.current;
    if (!map || !bounds) return;
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 7 });
  };

  return (
    <div className="relative">
      <div
        ref={containerRef}
        aria-label="Schematic OpenStreetMap corridor overview showing Ranchi departure hub, joining point, destinations, and return stop"
        className="h-[340px] sm:h-[400px] w-full rounded-lg border border-border overflow-hidden z-0"
      />
      {stops.length > 1 && (
        <button
          type="button"
          onClick={handleFitBounds}
          className="absolute right-3 top-3 z-[400] inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background/95 px-2.5 text-xs font-medium text-foreground shadow-sm hover:bg-surface transition-colors cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          Fit Full Route
        </button>
      )}
    </div>
  );
}
