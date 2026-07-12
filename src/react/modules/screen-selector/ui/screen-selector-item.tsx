import { DesktopSource } from "@/shared/types/entities/device";
import styles from './screen-selector-item.module.scss';
import classNames from 'classnames';

interface SelectorItemProps {
  source: DesktopSource;
  isSelected: boolean;
  onSelect: (sourceId: string) => void;
}

export const ScreenSelectorItem = ({ source, isSelected, onSelect }: SelectorItemProps) => {
  const rootClassName = classNames(styles.root, {
    [styles.selected]: isSelected,
  });

  const titleClassName = classNames(styles.title, {
    [styles.selected]: isSelected,
  });

  return (
    <div key={source.id} className={rootClassName} onClick={() => onSelect(source.id)}>
      <img className={styles.thumbnail} src={source.thumbnail} alt={source.name} />
      <div className={titleClassName}>{source.name}</div>
    </div>
  );
};