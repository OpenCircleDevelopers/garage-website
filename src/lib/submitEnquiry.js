const url = import.meta.env.VITE_ENQUIRY_URL;

// Connect the form here. Returns 'sent' or 'not-connected', and throws if sending fails.
export async function submitEnquiry(data) {
  if (!url) return 'not-connected';
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);
  return 'sent';
}
