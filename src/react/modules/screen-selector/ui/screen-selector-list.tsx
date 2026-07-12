import { DesktopSource } from "@/shared/types/entities/device";
import { FC } from "react";
import { ScreenSelectorEmptyState } from "./screen-selector-empty-state";
import { ScreenSelectorItem } from "./screen-selector-item";

import styles from './screen-selector-list.module.scss';

interface ScreenSelectorListProps {
    isLoading: boolean;
    selectedSourceId?: string;
    sources: DesktopSource[];
    onSelect: (sourceId: string) => void;
}

export const ScreenSelectorList: FC<ScreenSelectorListProps> = ({
    isLoading,
    selectedSourceId,
    sources,
    onSelect
}: ScreenSelectorListProps) => {
    if (isLoading) {
        return <ScreenSelectorEmptyState />;
    }

    return (
        <div className={styles.root}>
            {sources.map(source => (
                <ScreenSelectorItem
                  key={source.id}
                  source={source}
                  isSelected={selectedSourceId === source.id}
                  onSelect={onSelect}
                />
              ))}
          </div>
    );
}