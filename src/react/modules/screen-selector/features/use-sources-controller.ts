import { useEffect, useState } from 'react';

import { DesktopSource } from '@/shared/types/entities/device';
import { toast } from 'react-toastify';

export const useSourcesController = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [sources, setSources] = useState<DesktopSource[]>([]);
  const [selectedId, setSelectedId] = useState<string>();

  const handleSelect = (source: DesktopSource) => {
    setSelectedId(source.id);
  };

  useEffect(() => {
    window.electronAPI
      .getDesktopSources()
      .then((response: DesktopSource[]) => {
        setSources(response);
        setIsLoading(false);
      })
      .catch(() => {
        toast('Ошибка при получении источников экрана', { type: 'error' });
        setIsLoading(false);
      });
  }, []);

  return { isLoading, sources, selectedId, handleSelect };
};
