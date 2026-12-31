/* 진학 노트: 신호가 오면 소리 없는 알림 한 장만 띄워요(아이콘의 점). 내용은 받지도 보여주지도 않아요. 페이지를 저장하거나 가로채지 않아요 */
self.addEventListener('install',function(){ self.skipWaiting(); });
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push',function(e){ e.waitUntil(self.registration.showNotification('진학 노트',{body:'새 소식이 있어요',tag:'jn',renotify:false,silent:true,icon:'icon2-192.png',badge:'icon2-192.png'})); });
self.addEventListener('notificationclick',function(e){ e.notification.close(); e.waitUntil(self.clients.openWindow('./?go=1')); });
