const CJ_CLICK = "https://www.tkqlhce.com/click-101830918-17293139";

export function bookingUrl(search: string): string {
  const target = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(search)}`;
  return `${CJ_CLICK}?url=${encodeURIComponent(target)}`;
}
