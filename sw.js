// وینو - سرویس‌ورکر اعلان (فقط Push؛ هیچ فایلی را کش نمی‌کند)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || 'وینو', {
    body: d.body || 'پیام جدید',
    icon: 'icon-192.png', badge: 'icon-192.png',
    tag: (d.data && d.data.from) || 'vino', renotify: true,
    data: d.data || {}, dir: 'rtl', lang: 'fa'
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    for (const c of l) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
