export type Id = string | number;

export interface CardType {
  id: Id;
  columnId: Id;
  title: string;
  details: string;
}

export interface ColumnType {
  id: Id;
  title: string;
}
