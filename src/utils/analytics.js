import { ANALYTICS_EVENT_MESSAGE } from '../constants/waitlist.js';

/**
 * Logs simulated analytics for completed primary CRUD actions.
 * Never logs personal user information.
 */
export function trackPrimaryInteraction() {
  console.info(ANALYTICS_EVENT_MESSAGE);
}
