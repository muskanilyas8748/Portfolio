// Opens a compose window for the given email.
// On desktop it opens Gmail in a new tab (a plain mailto: link does nothing when no
// mail app is set up). On phones it uses mailto:, which opens the Gmail / Mail app.

const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export function mailtoUrl({ to, subject = "", body = "" }) {
  const q = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
  return `mailto:${to}?${q}`;
}

export function gmailUrl({ to, subject = "", body = "" }) {
  const q = new URLSearchParams({ view: "cm", fs: "1", to, su: subject, body });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function openMail(opts) {
  if (isMobile()) {
    window.location.href = mailtoUrl(opts);
    return;
  }
  const win = window.open(gmailUrl(opts), "_blank", "noopener,noreferrer");
  if (!win) window.location.href = mailtoUrl(opts); // popup blocked
}

// onClick helper for <a href="mailto:..."> links
export const onMailClick = (opts) => (e) => {
  e.preventDefault();
  openMail(opts);
};
