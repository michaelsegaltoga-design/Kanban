import { useState } from 'react';
import { CardType, ColumnType, Id } from '@/types/kanban';

const initialColumns: ColumnType[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'testing', title: 'Testing' },
  { id: 'done', title: 'Done' },
];

const initialCards: CardType[] = [
  { id: '1', columnId: 'todo', title: 'Research competitors', details: 'Look at Trello and Asana' },
  { id: '2', columnId: 'todo', title: 'Design DB schema', details: 'Draft the data models for the new project' },
  { id: '3', columnId: 'in-progress', title: 'Create wireframes', details: 'Figma mockups for the landing page' },
  { id: '4', columnId: 'review', title: 'API Authentication', details: 'Implement JWT based auth' },
  { id: '5', columnId: 'done', title: 'Setup repository', details: 'Initial commit and CI/CD setup' },
];

export function useKanbanBoard() {
  const [columns, setColumns] = useState<ColumnType[]>(initialColumns);
  const [cards, setCards] = useState<CardType[]>(initialCards);

  const addCard = (columnId: Id, title: string, details: string) => {
    const newCard: CardType = {
      id: Date.now().toString(), // Simple client ID generation
      columnId,
      title,
      details,
    };
    setCards((prev) => [...prev, newCard]);
  };

  const deleteCard = (cardId: Id) => {
    setCards((prev) => prev.filter((c) => c.id !== cardId));
  };

  const updateColumnTitle = (columnId: Id, newTitle: string) => {
    setColumns((prev) =>
      prev.map((col) => (col.id === columnId ? { ...col, title: newTitle } : col))
    );
  };

  const moveCard = (cardId: Id, newColumnId: Id) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, columnId: newColumnId } : c))
    );
  };

  return {
    columns,
    cards,
    setCards,
    addCard,
    deleteCard,
    updateColumnTitle,
    moveCard,
  };
}
