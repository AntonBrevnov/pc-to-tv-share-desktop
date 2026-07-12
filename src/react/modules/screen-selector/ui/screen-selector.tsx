import { Buttons } from '@/shared/ui';
import { ScreenSelectorItem } from './screen-selector-item';
import styles from './screen-selector.module.scss';
import { useSourcesController } from '../features';
import { ScreenSelectorList } from './screen-selector-list';

interface ScreenSelectorProps {
  onApply: (sourceId: string) => void;
  onCancel?: () => void;
}

export const ScreenSelector = ({ onApply, onCancel }: ScreenSelectorProps) => {
  const { isLoading, sources, selectedSourceId, selectedSourceName, handleSelectSource } =
    useSourcesController();

  const handleApply = () => {
    if (selectedSourceId) {
      onApply(selectedSourceId);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.overlay}>
        <div className={styles.container}>
          <ScreenSelectorList
            isLoading={isLoading}
            selectedSourceId={selectedSourceId}
            sources={sources}
            onSelect={handleSelectSource}
          />

          <div className={styles.footer}>
            <p className={styles.sourceName}>Выбранный источник: {selectedSourceName}</p>
            <div className={styles.buttonsWrapper}>
              <Buttons.DefaultButton
                isDisabled={!selectedSourceId}
                text="Применить"
                onClick={handleApply}
              />
              <Buttons.DefaultButton text="Отмена" onClick={onCancel} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
