import kbcLogo from "../assets/kbc_logo.jpeg";

export default function MobileBlock() {
  return (
    <div className="fixed inset-0 z-50 flex md:hidden flex-col items-center justify-center gap-4 bg-white px-8 text-center">
      <img src={kbcLogo} alt="KBC" className="h-14 w-14 rounded-full object-cover" />
      <p className="font-display text-lg text-[var(--kbc-gray-800)]">
        This plateforme is only available on tablet and computer screens
      </p>
    </div>
  );
}
