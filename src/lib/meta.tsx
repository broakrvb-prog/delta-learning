import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from './api';
import type { CategoryInfo, Level, LevelInfo, Meta } from './types';

interface MetaValue {
  meta: Meta | null;
  loading: boolean;
  error: string;
}

const MetaContext = createContext<MetaValue>({ meta: null, loading: true, error: '' });

export function MetaProvider({ children }: { children: ReactNode }) {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api<Meta>('/meta')
      .then(setMeta)
      .catch(() => setError('Impossible de charger le programme des cours.'))
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({ meta, loading, error }), [meta, loading, error]);
  return <MetaContext.Provider value={value}>{children}</MetaContext.Provider>;
}

export function useMeta(): MetaValue {
  return useContext(MetaContext);
}

export function levelInfo(meta: Meta | null, level: number | Level): LevelInfo | undefined {
  return meta?.levels.find((item) => item.level === Number(level));
}

export function categoryInfo(meta: Meta | null, id: string): CategoryInfo | undefined {
  return meta?.categories.find((item) => item.id === id);
}
