import { useEffect, useMemo, useState } from 'react';

import { DesktopSource } from '@/shared/types/entities/device';
import { SIGNS } from '@/shared/constants/common';
import { toast } from 'react-toastify';

export const useSourcesController = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [sources, setSources] = useState<DesktopSource[]>([]);
  const [selectedSourceId, setSelectedSourceId] = useState<string>();

  const selectedSourceName = useMemo(() => {
    return sources.find(s => s.id === selectedSourceId)?.name ?? SIGNS.DASH;
  }, [sources, selectedSourceId]);

  const handleSelectSource = (sourceId: string) => {
    setSelectedSourceId(sourceId);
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

  return { isLoading, sources, selectedSourceId, selectedSourceName, handleSelectSource };
};
