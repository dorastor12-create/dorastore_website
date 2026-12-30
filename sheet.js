const DORA_SHEET_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbzNwY8vPBBBSSu1asvTJSTfTPw1F1tYmM6BQ-IjxAZcSZVHP0QZiX8Q8fw6j3ESR9MVDw/exec';

async function sendOrderToGoogleSheet(orderPayload) {
  if (!DORA_SHEET_WEBHOOK_URL || DORA_SHEET_WEBHOOK_URL.includes('PASTE_')) {
    return { ok: false, skipped: true, reason: 'Missing webhook URL' };
  }

  try {
    await fetch(DORA_SHEET_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(orderPayload)
    });

    return { ok: true };
  } catch (err) {
    console.error('Google Sheet webhook error:', err);
    return { ok: false, error: err.message };
  }
}

window.sendOrderToGoogleSheet = sendOrderToGoogleSheet;
