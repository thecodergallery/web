import { useEffect, useState } from 'react';
import { DEFAULT_FLAVOR, filesFor, flavorSuffix, type ComponentSource, type Flavor, type RegistryItem } from '@/registry';

export function useComponentSource(item?: RegistryItem, flavor: Flavor = DEFAULT_FLAVOR) {
  const key = item && item.slug + flavorSuffix(flavor);
  const [result, setResult] = useState<{ key: string; source?: ComponentSource }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!item || !key) return;
    let active = true;
    filesFor(item, flavor).then(
      (source) => active && setResult({ key, source }),
      () => active && setResult({ key }),
    );
    return () => { active = false; };
  }, [item, key, flavor, attempt]);

  // A previous request can resolve while the visitor switches language.
  const current = result?.key === key ? result : undefined;
  return {
    source: current?.source,
    failed: Boolean(current && !current.source),
    retry: () => {
      setResult(undefined);
      setAttempt((n) => n + 1);
    },
  };
}
