export interface Person {
  id: string;
  name: string;
  createdAt: string;
}

export interface Goal {
  id: string;
  personId: string;
  title: string;
  sortOrder: number;
  createdAt: string;
}

// key: "goalId:YYYY-MM-DD"
export type CheckMap = Record<string, boolean>;
