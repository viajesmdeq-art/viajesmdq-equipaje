self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientsList) {
      if ('focus' in client) {
        await client.focus();
        try { client.navigate('./'); } catch (e) {}
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow('./');
  })());
});
