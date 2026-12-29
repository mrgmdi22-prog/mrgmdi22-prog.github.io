/* صيانة مؤقتة لصفحات التدريب والاختبارات.
   تعود الصفحات تلقائياً عند الموعد أدناه. للتمديد أو الإنهاء المبكر: غيّر التاريخ فقط (في مستودع الموقع ومستودع step). */
(function () {
  var END = Date.parse('2027-01-12T06:00:00+03:00');
  if (Date.now() >= END) return;
  var root = document.documentElement, s = document.currentScript;
  if (s && s.getAttribute('data-home') !== null) { root.classList.add('maint'); return; }
  try {
    if (/[?&]owner=1(&|$)/.test(location.search)) localStorage.setItem('maintOwner', '1');
    if (localStorage.getItem('maintOwner') === '1') return;
  } catch (e) {}
  root.style.visibility = 'hidden';
  location.replace('/maintenance.html');
})();
