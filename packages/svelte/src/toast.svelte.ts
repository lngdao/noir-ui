export type NoirToastTone = 'neutral' | 'success' | 'danger';

export type NoirToastItem = {
  id: number;
  message: string;
  tone: NoirToastTone;
};

let nextId = 1;

class NoirToastStore {
  items = $state<NoirToastItem[]>([]);

  show(message: string, tone: NoirToastTone = 'neutral', durationMs = 2800) {
    const id = nextId++;
    this.items = [...this.items, { id, message, tone }];
    setTimeout(() => this.dismiss(id), durationMs);
    return id;
  }

  dismiss(id: number) {
    this.items = this.items.filter(t => t.id !== id);
  }
}

export const noirToasts = new NoirToastStore();
