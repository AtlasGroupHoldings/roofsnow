// Sends the quote form in the background. If the form service is down,
// the visitor is offered a pre-filled text message instead, so no lead is lost.
(function () {
  var f = document.getElementById('quote');
  if (!f) return;
  var PHONE = '+17167770661';
  function summary() {
    return 'Roof snow quote request\n' +
      'Name: ' + f.Name.value + '\n' +
      'Phone: ' + f.Phone.value + '\n' +
      'Address: ' + f.Address.value + '\n' +
      'Need: ' + f.Need.value + '\n' +
      'Roof: ' + f.Roof.value +
      (f.Notes.value ? '\nNotes: ' + f.Notes.value : '');
  }
  function fallback() {
    var body = encodeURIComponent(summary());
    f.innerHTML =
      '<h2>Almost done</h2>' +
      '<p class="sub">Our form is having trouble right now. Tap below to send your request by text, or call us.</p>' +
      '<a class="callbtn" style="display:block;text-align:center;margin:12px 0" href="sms:' + PHONE + '?&body=' + body + '">Text my request</a>' +
      '<a class="callbtn" style="display:block;text-align:center;background:#0f2a44" href="tel:' + PHONE + '">Call (716) 777-0661</a>';
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = f.querySelector('button');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    var data = {};
    new FormData(f).forEach(function (v, k) { data[k] = v; });
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; fallback(); } }, 12000);
    fetch('https://formsubmit.co/ajax/nicholas@atlasgroupholdingsllc.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (done) return; done = true; clearTimeout(timer);
      if (j && (j.success === true || j.success === 'true')) { location.href = 'thanks.html'; }
      else { fallback(); }
    }).catch(function () {
      if (done) return; done = true; clearTimeout(timer); fallback();
    });
  });
})();
