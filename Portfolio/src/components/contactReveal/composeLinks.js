const enc = encodeURIComponent;

const mailtoUrl = ({ to, subject, body }) =>
  `mailto:${to}?subject=${enc(subject)}&body=${enc(body)}`;

const gmailWebUrl = ({ to, subject, body }) =>
  `https://mail.google.com/mail/u/0/?to=${enc(to)}&su=${enc(subject)}&body=${enc(body)}&tf=cm`;
const gmailIosUrl = ({ to, subject, body }) =>
  `googlegmail:///co?to=${enc(to)}&subject=${enc(subject)}&body=${enc(body)}`;

const gmailAndroidIntent = (mail) =>
  `intent:${mail.to}?subject=${enc(mail.subject)}&body=${enc(mail.body)}` +
  `#Intent;scheme=mailto;package=com.google.android.gm;` +
  `S.browser_fallback_url=${enc(mailtoUrl(mail))};end`;

export const detectPlatform = () => {
  const ua = navigator.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
};

export function openGmailCompose(mail) {
  const platform = detectPlatform();

  if (platform === "android") {
    window.location.href = gmailAndroidIntent(mail);
    return { result: "app" };
  }

  if (platform === "ios") {
    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    document.addEventListener("visibilitychange", cancel, { once: true });
    window.addEventListener("pagehide", cancel, { once: true });
    window.addEventListener("blur", cancel, { once: true });
    window.location.href = gmailIosUrl(mail);
    setTimeout(() => {
      if (!cancelled && document.visibilityState === "visible") {
        window.location.href = mailtoUrl(mail);
      }
    }, 2500);
    return { result: "app" };
  }

  const url = gmailWebUrl(mail);
  const tab = window.open(url, "_blank");
  if (!tab) return { result: "blocked", url };
  tab.opener = null;
  return { result: "tab", url };
}

export { gmailWebUrl, gmailIosUrl, gmailAndroidIntent, mailtoUrl };