import { Icon, type IconName } from "./Icons";

/** Carré d’icône dégradé violet glossy. */
export function IconBadge({ name, size = 56 }: { name: IconName; size?: 40 | 56 }) {
  const box = size === 56 ? "size-14 rounded-2xl" : "size-10 rounded-xl";
  const icon = size === 56 ? 24 : 20;
  return (
    <span className={`btn-primary gloss flex shrink-0 items-center justify-center ${box}`}>
      <Icon name={name} width={icon} height={icon} />
    </span>
  );
}
