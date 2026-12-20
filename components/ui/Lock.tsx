import Image from "next/image";

/**
 * Cadenas (LockTop.png + LockMain.png), proportions reprises du portfolio :
 * anse ≈ 71 % de la largeur du corps, abaissée de ≈ 47 % de sa hauteur pour le chevaucher.
 * Au survol du lien parent (`group`), l’anse descend : le cadenas se ferme.
 */
export function Lock({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Cadenas chiffré"
      className={`flex flex-col items-center drop-shadow-[0_0_24px_rgba(139,92,246,0.75)] ${className}`}
    >
      <Image
        src="/LockTop.png"
        alt=""
        width={104}
        height={88}
        className="h-auto w-[71.4%] translate-y-[47%] transition-transform duration-200 ease-out group-hover:translate-y-[104%] group-focus-visible:translate-y-[104%] motion-reduce:transition-none"
      />
      <Image
        src="/LockMain.png"
        alt=""
        width={160}
        height={160}
        className="relative z-10 h-auto w-full"
      />
    </span>
  );
}
