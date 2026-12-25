export class GuestStore {
  private static instance: GuestStore;
  private readonly guestIds: Set<string> = new Set();

  private constructor() {}

  public static getInstance(): GuestStore {
    if (!GuestStore.instance) {
      GuestStore.instance = new GuestStore();
    }
    return GuestStore.instance;
  }

  public add(guestId: string): void {
    this.guestIds.add(guestId);
  }

  public has(guestId: string): boolean {
    return this.guestIds.has(guestId);
  }
}
