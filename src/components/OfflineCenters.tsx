// File: components/OfflineCenters.tsx
import React from 'react';

const centerLocations = [
  {
    label: ' Head Office',
    address: '16/12 gold tower wave one mall sector 18 noida 201301',
    info: 'Mobile: +91 9572503390',
    url: 'https://www.google.com/maps?q=28.5702457427979,77.3231658935547',
  },
  {
    label: 'Branch 1',
    address: 'Block A 131-132 3rd floor Gandhi Vihar, Gopalpur Village 110009, New Delhi',
    info: 'Mobile: +91 9572503390',
    url: 'https://www.google.com/maps?q=28.7217445373535,77.2138519287109',
  },
  {
    label: 'Branch 2',
    address: '1/1 Labour Colony Govind Nagar Kanpur 208006',
    info: 'Mobile: +91 9572503390',
    url: 'https://www.google.com/maps/place/26%C2%B026\'59.9%22N+80%C2%B017\'45.4%22E/@26.4499607,80.2933693,17z/data=!3m1!4b1!4m4!3m3!8m2!3d26.4499607!4d80.2959442?entry=ttu',
  },
  {
    label: 'Branch 3 ',
    address: 'Baba Ji Ka Akhara, Nearby Rainbow Hospital, Behind Barsana Dhaba, Post Office- Dafi, Narayan pur Dafi, varanasi,221011',
    info: 'Mobile: +91 9205729343',
    url: 'https://www.google.com/maps?q=25.2491130828857,82.9822158813477',
  },
];

export default function OfflineCenters() {
  return (
    <section className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-center mb-8">
        <span className="inline-block px-4 py-1 bg-green-100 text-green-600 rounded-full font-medium mb-3">
          Our Offline Centers
        </span>
        <h2 className="text-3xl font-bold mb-2">
          <span className="text-black">Aasan Academy</span>'s <span className="text-green-500">Physical Locations</span>
        </h2>
        <p className="text-gray-600 text-3xl">
         Join us online to experience advanced learning environments and personal guidance from our experts.
          <br />
          <span className="font-semibold">Owner:</span> Rakesh Roshan
        </p>
      </div>

      {/* ✅ Grid layout with 4 in a row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {centerLocations.map((center, idx) => (
          <a
            key={idx}
            href={center.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center bg-white rounded-xl shadow-md p-6 border border-green-100 transition-transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <div className="h-14 w-14 flex items-center justify-center rounded-full bg-green-400 text-white mb-2">
              {/* Location Pin ICON */}
              <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 2C8.13 2 5 5.13 5 9c0 5.25 6.75 12 7 12 .25 0 7-6.75 7-12 0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"
                />
              </svg>
            </div>
            <div className="text-lg font-bold text-green-700 mb-1">{center.label}</div>
            <p className="text-center text-gray-700 mb-1">{center.address}</p>
            <span className="text-gray-600">{center.info}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
