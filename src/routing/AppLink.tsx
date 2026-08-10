import type { AnchorHTMLAttributes, MouseEvent } from "react";

export type Navigate = (href: string) => void;

type AppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  navigate: Navigate;
};

export function AppLink({ href, navigate, onClick, ...props }: AppLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  return <a href={href} onClick={handleClick} {...props} />;
}
