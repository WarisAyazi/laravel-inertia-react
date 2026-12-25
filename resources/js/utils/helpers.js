import { formatDistance, parseISO } from "date-fns";
// import { differenceInDays } from 'date-fns/esm';

// We want to make this function work for both Date objects and strings (which come from Supabase)
export const subtractDates = (dateStr1, dateStr2) =>
    differenceInDays(parseISO(String(dateStr1)), parseISO(String(dateStr2)));

export const formatDistanceFromNow = (dateStr) =>
    formatDistance(parseISO(dateStr), new Date(), {
        addSuffix: true,
    })
        .replace("about ", "")
        .replace("in", "In");

// Supabase needs an ISO date string. However, that string will be different on every render because the MS or SEC have changed, which isn't good. So we use this trick to remove any time
export const getToday = function (options = {}) {
    const today = new Date();

    // This is necessary to compare with created_at from Supabase, because it it not at 0.0.0.0, so we need to set the date to be END of the day when we compare it with earlier dates
    if (options?.end)
        // Set to the last second of the day
        today.setUTCHours(23, 59, 59, 999);
    else today.setUTCHours(0, 0, 0, 0);
    return today.toISOString();
};

export const formatCurrency = (value) =>
    new Intl.NumberFormat("en", { currency: "Afg" }).format(value);

const KEY = "hasNotification";
const TTL = 12 * 60 * 60 * 1000;

export function saveNotification(count) {
    const existing = getNotification();

    if (existing !== null) return;

    const data = {
        value: count,
        expiry: Date.now() + TTL,
    };

    sessionStorage.setItem(KEY, JSON.stringify(data));
}

export function getNotification() {
    const item = sessionStorage.getItem(KEY);

    if (!item) return null;

    try {
        const data = JSON.parse(item);

        if (typeof data.expiry !== "number" || Date.now() >= data.expiry) {
            sessionStorage.removeItem(KEY);
            return null;
        }

        return data.value;
    } catch {
        sessionStorage.removeItem(KEY);
        return null;
    }
}
