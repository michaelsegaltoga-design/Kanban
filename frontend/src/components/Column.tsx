import React, { useState, useRef, useEffect } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CardType, ColumnType, Id } from '@/types/kanban';
import { Card } from './Card';
import { Plus, Check, X } from 'lucide-react';
import styles from './Column.module.css';

interface Props {
  column: ColumnType;
  cards: CardType[];
  onAddCard: (columnId: Id, title: string, details: string) => void;
  onDeleteCard: (cardId: Id) => void;
  onUpdateTitle: (columnId: Id, newTitle: string) => void;
  index?: number;
}

export function Column({ column, cards, onAddCard, onDeleteCard, onUpdateTitle, index }: Props) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleValue, setTitleValue] = useState(column.title);

  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDetails, setNewCardDetails] = useState('');

  const titleInputRef = useRef<HTMLInputElement>(null);
  const addTitleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [isEditingTitle]);

  useEffect(() => {
    if (isAddingCard && addTitleInputRef.current) {
      addTitleInputRef.current.focus();
    }
  }, [isAddingCard]);

  const handleTitleSubmit = () => {
    if (titleValue.trim() !== '' && titleValue !== column.title) {
      onUpdateTitle(column.id, titleValue.trim());
    } else {
      setTitleValue(column.title);
    }
    setIsEditingTitle(false);
  };

  const handleAddCardSubmit = () => {
    if (newCardTitle.trim() !== '') {
      onAddCard(column.id, newCardTitle.trim(), newCardDetails.trim());
      setNewCardTitle('');
      setNewCardDetails('');
      setIsAddingCard(false);
    }
  };

  const accentColors = [
    'var(--color-gray-text)',
    'var(--color-blue-primary)',
    'var(--color-accent-yellow)',
    'var(--color-purple-secondary)',
    'var(--color-dark-navy)',
  ];
  const accentColor = index !== undefined ? accentColors[index % accentColors.length] : 'var(--color-border)';

  return (
    <div 
      className={`${styles.column} ${isOver ? styles.columnOver : ''}`}
      style={{ 
        borderTop: `4px solid ${accentColor}`,
        '--column-bg': index !== undefined ? `color-mix(in srgb, ${accentColor} 30%, transparent)` : 'var(--color-background)'
      } as React.CSSProperties}
    >
      <div className={styles.header}>
        {isEditingTitle ? (
          <div className={styles.editTitleForm}>
            <input
              ref={titleInputRef}
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleTitleSubmit();
                if (e.key === 'Escape') {
                  setTitleValue(column.title);
                  setIsEditingTitle(false);
                }
              }}
              onBlur={handleTitleSubmit}
              className={styles.titleInput}
            />
          </div>
        ) : (
          <div 
            className={styles.titleDisplay} 
            onClick={() => setIsEditingTitle(true)}
            title="Click to rename column"
          >
            <h2 className={styles.title}>{column.title}</h2>
            <div className={styles.count}>{cards.length}</div>
          </div>
        )}
      </div>

      <div ref={setNodeRef} className={styles.cardContainer}>
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <Card key={card.id} card={card} onDelete={onDeleteCard} />
          ))}
        </SortableContext>
      </div>

      {isAddingCard ? (
        <div className={styles.addCardForm}>
          <input
            ref={addTitleInputRef}
            placeholder="Card title..."
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            className={styles.addCardInput}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddCardSubmit();
              if (e.key === 'Escape') setIsAddingCard(false);
            }}
          />
          <textarea
            placeholder="Details (optional)..."
            value={newCardDetails}
            onChange={(e) => setNewCardDetails(e.target.value)}
            className={styles.addCardTextarea}
            rows={2}
          />
          <div className={styles.addCardActions}>
            <button className={styles.primaryButton} onClick={handleAddCardSubmit}>
              <Check size={16} /> Add
            </button>
            <button className={styles.cancelButton} onClick={() => setIsAddingCard(false)}>
              <X size={16} />
            </button>
          </div>
        </div>
      ) : (
        <button className={styles.addCardButton} onClick={() => setIsAddingCard(true)}>
          <Plus size={16} /> Add a card
        </button>
      )}
    </div>
  );
}
