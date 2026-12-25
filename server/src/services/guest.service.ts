import { randomUUID } from "crypto";
import { GuestStore } from "../stores/guest.store";

export class GuestService {
  private readonly guestStore: GuestStore;

  constructor() {
    this.guestStore = GuestStore.getInstance();
  }

  public createGuest(): { guestId: string } {
    const guestId = randomUUID();
    this.guestStore.add(guestId);
    return { guestId };
  }
}
