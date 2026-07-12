import { Buttons } from '@/shared/ui';
import { ScreenSelectorItem } from './screen-selector-item';
import styles from './screen-selector.module.scss';
import { useSourcesController } from '../features';

interface ScreenSelectorProps {
  onApply: (sourceId: string) => void;
  onCancel?: () => void;
}

export const ScreenSelector = ({ onApply, onCancel }: ScreenSelectorProps) => {
    const { isLoading, sources, selectedId, handleSelect } = useSourcesController();

  const handleApply = () => {
    if (selectedId) {
      onApply(selectedId);
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.container}>
        <div className={styles.selector}>
          <div className={styles.sources}>
            {isLoading ? (
              <h1 className={styles.loading}>Загрузка...</h1>
            ) : (
              sources.map(source => (
                <ScreenSelectorItem
                  key={source.id}
                  source={source}
                  isSelected={selectedId === source.id}
                  onSelect={handleSelect}
                />
              ))
            )}
          </div>

          <div className={styles.footer}>
            <Buttons.DefaultButton isDisabled={!selectedId} text="Применить" onClick={handleApply} />
            <Buttons.DefaultButton text="Отмена" onClick={onCancel} />
          </div>
        </div>
      </div>
    </div>
  );
};
