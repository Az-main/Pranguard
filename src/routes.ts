import { NAV_ITEMS } from './components/icons';
import type { PageId } from './types';
export const PAGES: readonly PageId[] = NAV_ITEMS.map((item) => item[0]);
export function currentPage(): PageId {
  return PAGES.find((id) => '#/' + id === window.location.hash) ?? 'demo';
}
