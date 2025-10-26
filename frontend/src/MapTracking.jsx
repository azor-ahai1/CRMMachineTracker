import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MapTracking = ({ machines }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});

  useEffect(() => {
    if (mapInstanceRef.current) return;

    // Create map instance centered on Punjab
    const map = L.map(mapRef.current).setView([30.7333, 76.7794], 8);
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers when machines data changes
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;

    // Remove old markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    // Add new markers
    machines.forEach(machine => {
      const color = 
        machine.status === 'IN_USE' ? '#22c55e' :
        machine.status === 'IDLE' ? '#eab308' :
        machine.status === 'IN_TRANSIT' ? '#3b82f6' :
        machine.status === 'MAINTENANCE' ? '#f97316' :
        '#ef4444';

      const marker = L.circleMarker(
        [machine.location.lat, machine.location.lng],
        {
          radius: 8,
          fillColor: color,
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        }
      ).addTo(map);

      const popupContent = `
        <div style="font-family: sans-serif;">
          <strong style="color: #1e40af; font-size: 14px;">${machine.name}</strong><br/>
          <span style="font-size: 12px; color: #4b5563;">ID: ${machine.id}</span><br/>
          <span style="font-size: 12px; color: #4b5563;">Status: ${machine.status.replace(/_/g, ' ')}</span><br/>
          <span style="font-size: 12px; color: #4b5563;">Operator: ${machine.operator}</span><br/>
          <span style="font-size: 12px; color: #4b5563;">CHC: ${machine.chc}</span>
        </div>
      `;

      marker.bindPopup(popupContent);
      markersRef.current[machine.id] = marker;
    });

  }, [machines]);

  return (
    <div ref={mapRef} style={{ height: '100%', width: '100%', borderRadius: '8px' }} />
  );
};

export default MapTracking;