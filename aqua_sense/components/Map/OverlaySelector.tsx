"use client";

const overlays = [
  { id: "oxygen", label: "Oxygen", emoji: "🔵" },
  { id: "chlorophyll", label: "Chlorophyll", emoji: "🟢" },
  { id: "turbidity", label: "Turbidity", emoji: "🟤" },
  { id: "pollution", label: "Pollution", emoji: "🔴" },
];

interface OverlaySelectorProps {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export default function OverlaySelector({
  selected,
  onSelect,
}: OverlaySelectorProps) {
  return (
    <div className="absolute top-4 left-4 z-[1000] glass-card p-3 space-y-2 min-w-[140px]">
      <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold mb-1">
        Overlay
      </div>
      {overlays.map((o) => (
        <button
          key={o.id}
          onClick={() => onSelect(selected === o.id ? null : o.id)}
          className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
            selected === o.id
              ? "bg-electric/20 text-electric border border-electric/30"
              : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
          }`}
        >
          {o.emoji} {o.label}
        </button>
      ))}
      {selected && (
        <button
          onClick={() => onSelect(null)}
          className="w-full text-center text-[10px] text-gray-500 hover:text-gray-300 mt-1"
        >
          clear
        </button>
      )}
    </div>
  );
}
