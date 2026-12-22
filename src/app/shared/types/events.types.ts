/** Upcoming Slotbot event as the sidebar shows it */
export interface SlotbotEvent {
    id: number;
    name: string;
    tags: string[];
    /** ISO date-time */
    startsAt: string;
    type: string | null;
    url: string;
}
