export async function submitContact(post, endpoint, details, signal) {
  try {
    await post(endpoint, details, { signal });
    return signal.aborted ? "cancelled" : "sent";
  } catch {
    return signal.aborted ? "cancelled" : "failed";
  }
}
