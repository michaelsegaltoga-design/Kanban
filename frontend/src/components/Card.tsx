import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CardType, Id } from '@/types/kanban';
import { Trash2 } from 'lucide-react';
import styles from './Card.module.css';

interface Props {
  card: CardType;
  onDelete: (id: Id) => void;
}

export function Card({ card, onDelete }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: {
      type: 'Card',
      card,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (isDragging) {
    return (
      <div 
        ref={setNodeRef} 
        style={style} 
        className={`${styles.card} ${styles.dragging}`}
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={styles.card}
      {...attributes}
      {...listeners}
    >
      <div className={styles.header}>
        <h3 className={styles.title}>{card.title}</h3>
        <button 
          className={styles.deleteButton} 
          onClick={(e) => {
            e.stopPropagation();
            // In a drag context, pointer events might fire, so stop propagation is key
            onDelete(card.id);
          }}
          onPointerDown={(e) => {
            // Prevent drag from starting when clicking delete
            e.stopPropagation();
          }}
          title="Delete card"
        >
          <Trash2 size={16} />
        </button>
      </div>
      <p className={styles.details}>{card.details}</p>
    </div>
  );
}
