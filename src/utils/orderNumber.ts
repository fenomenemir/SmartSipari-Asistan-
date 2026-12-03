export function generateTrackingNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  
  // Try retrieving sequence counter from localStorage
  const storageKey = `comertler_order_seq_${year}${month}${day}`;
  let seq = 1;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      seq = parseInt(saved, 10) + 1;
    }
    localStorage.setItem(storageKey, String(seq));
  } catch {
    seq = Math.floor(10 + Math.random() * 90);
  }

  const seqStr = String(seq).padStart(4, '0');
  return `COM-${year}${month}${day}-${seqStr}`;
}

export function formatDateTime(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}.${month}.${year} – ${hours}.${minutes}`;
}
