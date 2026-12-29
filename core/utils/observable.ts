type Observer<T> = (value: T) => void;
type Subscriber<T> = (value: T) => void;

class Observable<T> {
  observers = new Array<Observer<T>>();
  value;

  constructor(value: T) {
    this.value = value;
  }

  subscribe(subscriber: Subscriber<T>) {
    this.observers.push(subscriber);
  }

  unsubscribe(subscriber: Subscriber<T>) {
    this.observers = this.observers.filter(
      (observer) => observer !== subscriber
    );
  }

  get(): T {
    return this.value;
  }

  set(value: T): void {
    this.commit(value)();
  }

  /**
   * Updates the value without notifying the observers and returns a function
   * that does. This allows to update several observables that belong together
   * before any observer runs, so observers never see a partially updated state.
   */
  commit(value: T): () => void {
    if (this.value === value) return () => {};
    this.value = value;

    return () => {
      for (const observer of this.observers) {
        observer(this.value);
      }
    };
  }
}

export { Observable };
