export type NoirToastTone = 'neutral' | 'success' | 'danger';

export type NoirToastItem = {
  id: number;
  message: string;
  tone: NoirToastTone;
};

export declare const noirToasts: {
  items: NoirToastItem[];
  show(message: string, tone?: NoirToastTone, durationMs?: number): number;
  dismiss(id: number): void;
};
