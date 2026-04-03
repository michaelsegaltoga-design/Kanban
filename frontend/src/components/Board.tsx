import React, { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useKanbanBoard } from '@/hooks/useKanbanBoard';
import { Column } from './Column';
import { Card } from './Card';
import { CardType, Id } from '@/types/kanban';
import styles from './Board.module.css';

export function Board() {
  const {
    columns,
    cards,
    addCard,
    deleteCard,
    updateColumnTitle,
    reorderCards,
    setCards
  } = useKanbanBoard();

  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const { data } = active;
    if (data.current?.type === 'Card') {
      setActiveCard(data.current.card);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveACard = active.data.current?.type === 'Card';
    const isOverACard = over.data.current?.type === 'Card';
    const isOverAColumn = over.data.current?.type === 'Column';

    if (!isActiveACard) return;

    // Dropping a card over another card in a different column
    if (isOverACard) {
      const activeIndex = cards.findIndex((c) => c.id === activeId);
      const overIndex = cards.findIndex((c) => c.id === overId);

      if (cards[activeIndex].columnId !== cards[overIndex].columnId) {
        setCards((prev) => {
          const newCards = [...prev];
          newCards[activeIndex].columnId = newCards[overIndex].columnId;
          return newCards;
        });
      }
    }

    // Dropping a card over an empty column
    if (isOverAColumn) {
      const activeIndex = cards.findIndex((c) => c.id === activeId);
      if (cards[activeIndex].columnId !== overId) {
        setCards((prev) => {
          const newCards = [...prev];
          newCards[activeIndex].columnId = overId as Id;
          return newCards;
        });
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    // Finally reorder within the same or different container using robust strategy
    reorderCards(activeId, overId);
  };

  const dropAnimationConfig = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.4',
        },
      },
    }),
  };

  return (
    <div className={styles.boardContainer}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className={styles.board}>
          {columns.map((column, index) => (
            <Column
              key={column.id}
              column={column}
              index={index}
              cards={cards.filter((c) => c.columnId === column.id)}
              onAddCard={addCard}
              onDeleteCard={deleteCard}
              onUpdateTitle={updateColumnTitle}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={dropAnimationConfig}>
          {activeCard ? <Card card={activeCard} onDelete={() => {}} /> : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
