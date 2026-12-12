let nextId = 1;

class NoirToastStore {
  items = $state([]);

  show(message, tone = 'neutral', durationMs = 2800) {
    const id = nextId++;
    this.items = [...this.items, { id, message, tone }];
    setTimeout(() => this.dismiss(id), durationMs);
    return id;
  }

  dismiss(id) {
    this.items = this.items.filter(t => t.id !== id);
  }
}

export const noirToasts = new NoirToastStore();
