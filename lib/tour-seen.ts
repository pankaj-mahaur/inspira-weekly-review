// Whether this browser has seen the tour. Nothing about the visitor is sent or stored on the server.
const KEY = "tour-seen";

export function isTourSeen() {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    // A browser can refuse to remember anything. Then the tour would come back every time.
    return true;
  }
}

export function setTourSeen(isSeen: boolean) {
  if (isSeen) localStorage.setItem(KEY, "yes");
  else localStorage.removeItem(KEY);
  // The browser tells only the other tabs about a change, so this tells our own.
  window.dispatchEvent(new Event("storage"));
}

export function onTourSeenChange(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}
