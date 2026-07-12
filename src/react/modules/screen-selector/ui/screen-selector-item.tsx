import { DesktopSource } from "@/shared/types/entities/device";
import styles from './screen-selector-item.module.scss';

interface SelectorItemProps {
  source: DesktopSource;
  isSelected: boolean;
  onSelect: (source: DesktopSource) => void;
}

export const ScreenSelectorItem = ({ source, isSelected, onSelect }: SelectorItemProps) => {
  const rootClassName = `${styles.root} ${isSelected ? styles['root--selected'] : ''}`;

  return (
    <div key={source.id} className={rootClassName} onClick={() => onSelect(source)}>
      {source.name}
      <img className={styles.thumbnail} src={source.thumbnail} alt={source.name} />
    </div>
  );
};