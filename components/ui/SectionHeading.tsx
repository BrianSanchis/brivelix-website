type Props = {
  eyebrow: string;
  title: React.ReactNode;
  centered?: boolean;
  id?: string;
  children?: React.ReactNode;
};

export function SectionHeading({ eyebrow, title, centered, id, children }: Props) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        id={id}
        className="mt-4 font-mono text-[32px] leading-[1.15] font-extrabold tracking-tight text-balance sm:text-[42px]"
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
