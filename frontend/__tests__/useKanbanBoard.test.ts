import { renderHook, act } from '@testing-library/react';
import { useKanbanBoard } from '../src/hooks/useKanbanBoard';

describe('useKanbanBoard', () => {
  it('initializes with default data', () => {
    const { result } = renderHook(() => useKanbanBoard());
    expect(result.current.columns.length).toBe(5);
    expect(result.current.cards.length).toBe(5);
  });

  it('can add a card', () => {
    const { result } = renderHook(() => useKanbanBoard());
    act(() => {
      result.current.addCard('todo', 'Test Card', 'Test Details');
    });
    expect(result.current.cards.length).toBe(6);
    expect(result.current.cards[result.current.cards.length - 1].title).toBe('Test Card');
  });

  it('can delete a card', () => {
    const { result } = renderHook(() => useKanbanBoard());
    const cardIdToDelete = '1';
    act(() => {
      result.current.deleteCard(cardIdToDelete);
    });
    expect(result.current.cards.length).toBe(4);
    expect(result.current.cards.find(c => c.id === cardIdToDelete)).toBeUndefined();
  });

  it('can update a column title', () => {
    const { result } = renderHook(() => useKanbanBoard());
    act(() => {
      result.current.updateColumnTitle('todo', 'New To Do Title');
    });
    expect(result.current.columns.find(c => c.id === 'todo')?.title).toBe('New To Do Title');
  });

  it('can move a card', () => {
    const { result } = renderHook(() => useKanbanBoard());
    act(() => {
      result.current.moveCard('1', 'done');
    });
    expect(result.current.cards.find(c => c.id === '1')?.columnId).toBe('done');
  });
});
