import { useOutletContext } from 'react-router-dom';

export type LibraryContext = { openBrowse: () => void };

/** The pages under the library call this to open the component list on phones. */
export function useLibrary() {
  return useOutletContext<LibraryContext | undefined>() ?? { openBrowse: () => {} };
}
