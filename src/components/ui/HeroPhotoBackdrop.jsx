export default function HeroPhotoBackdrop() {
  return (
    <div className="absolute inset-0 bg-[#14161a]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(109,40,217,0.35), transparent 55%), radial-gradient(circle at 75% 70%, rgba(15,107,79,0.35), transparent 55%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center opacity-100">
        <span className="font-mono text-[11px] text-paper/40 border border-paper/20 rounded-full px-3 py-1.5">
          <img
            src="/abdulsalam.png"
            className="absolute inset-0 h-full w-full object-cover"
            alt="Abdulsalam Olamoyegun"
          />
        </span>
      </div>
    </div>
  );
}
