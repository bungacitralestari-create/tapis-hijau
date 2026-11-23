import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { StatusBadge } from './StatusBadge';
import { MapPin, Navigation, Eye } from 'lucide-react';

// Fix Leaflet default icon path
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom SVG status pins
const createStatusPin = (status) => {
  let color = '#64748b';
  if (status === 'Terverifikasi') color = '#0284c7';
  if (status === 'Ditugaskan') color = '#7e22ce';
  if (status === 'Dalam Penanganan') color = '#d97706';
  if (status === 'Kendala') color = '#ea580c';
  if (status === 'Selesai') color = '#16a34a';
  if (status === 'Ditolak') color = '#ba1a1a';

  return L.divIcon({
    className: 'custom-status-pin',
    html: `
      <div style="background-color: ${color}; width: 28px; height: 28px; border-radius: 50%; border: 3px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white;">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/></svg>
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
};

// Facility pin
const createFacilityPin = (tipe) => {
  let color = '#005C55';
  let symbol = 'T';
  if (tipe === 'bank_sampah') {
    color = '#F59E0B';
    symbol = 'B';
  } else if (tipe === 'RTH') {
    color = '#10B981';
    symbol = 'R';
  }

  return L.divIcon({
    className: 'facility-pin',
    html: `
      <div style="background-color: ${color}; width: 26px; height: 26px; border-radius: 8px; border: 2px solid white; box-shadow: 0 3px 8px rgba(0,0,0,0.25); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 11px;">
        ${symbol}
      </div>
    `,
    iconSize: [26, 26],
    iconAnchor: [13, 13]
  });
};

// Pin location picker subcomponent
function LocationPicker({ onLocationSelect, selectedPos }) {
  useMapEvents({
    click(e) {
      if (onLocationSelect) {
        onLocationSelect(e.latlng.lat, e.latlng.lng);
      }
    },
  });

  if (!selectedPos) return null;

  const pinIcon = L.divIcon({
    className: 'picker-pin',
    html: `
      <div style="background-color: #005C55; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center;">
        <div style="width: 10px; height: 10px; background: #FFB95F; border-radius: 50%; transform: rotate(45deg);"></div>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 34]
  });

  return (
    <Marker position={[selectedPos.lat, selectedPos.lng]} icon={pinIcon}>
      <Popup>
        <span className="text-xs font-semibold">Titik Lokasi Terpilih</span>
      </Popup>
    </Marker>
  );
}

export const LeafletMap = ({
  reports = [],
  facilities = [],
  onSelectReport,
  pickerMode = false,
  selectedLocation,
  onLocationSelect,
  height = "h-[480px]"
}) => {
  // Bandar Lampung Center
  const defaultCenter = [-5.4131, 105.2575];

  return (
    <div className={`w-full ${height} rounded-2xl overflow-hidden border border-slate-200/80 shadow-soft relative`}>
      <MapContainer
        center={selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : defaultCenter}
        zoom={13}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Location Picker when user is creating report */}
        {pickerMode && (
          <LocationPicker
            selectedPos={selectedLocation}
            onLocationSelect={onLocationSelect}
          />
        )}

        {/* Reports markers */}
        {!pickerMode && reports.map(r => (
          <Marker
            key={r.id}
            position={[r.latitude, r.longitude]}
            icon={createStatusPin(r.status)}
          >
            <Popup>
              <div className="w-56 p-1 text-on-surface">
                <div className="flex items-center justify-between gap-1 mb-1.5">
                  <span className="text-[11px] font-bold text-primary">{r.kode}</span>
                  <StatusBadge status={r.status} size="xs" />
                </div>
                <h4 className="font-bold text-xs mb-1 line-clamp-1">{r.kategori_nama}</h4>
                <p className="text-[11px] text-slate-500 mb-2 line-clamp-2">{r.alamat}</p>
                {r.foto_url && (
                  <div className="w-full h-24 rounded-lg overflow-hidden bg-slate-100 mb-2">
                    <img src={r.foto_url} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <button
                  onClick={() => onSelectReport && onSelectReport(r)}
                  className="w-full py-1.5 bg-primary text-white font-semibold text-xs rounded-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Buka Detail Tiket
                </button>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Facility markers */}
        {!pickerMode && facilities.map(f => (
          <Marker
            key={`fac-${f.id}`}
            position={[f.lat, f.lng]}
            icon={createFacilityPin(f.tipe)}
          >
            <Popup>
              <div className="p-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">{f.tipe}</span>
                <h4 className="font-bold text-xs text-on-surface">{f.nama}</h4>
                <p className="text-[11px] text-slate-500">{f.keterangan}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

