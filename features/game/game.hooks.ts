import { type RefObject, useEffect } from 'react';

/**
 * Makes `ref` (a direct child of <body>) a real modal while mounted: everything behind it leaves the tab
 * order and the accessibility tree, and focus goes back to where it was on close.
 */
export function useModal(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const opener = document.activeElement;
    const behind = [...document.body.children].filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== ref.current && el.tagName !== 'SCRIPT',
    );
    for (const el of behind) el.inert = true;
    return () => {
      for (const el of behind) el.inert = false;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [ref]);
}
