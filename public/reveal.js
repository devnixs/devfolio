// Email reveal — keeps the address out of the static HTML (scrapers)
// while staying keyboard/screen-reader accessible.
(function () {
  var wrap = document.getElementById('contact-email');
  var button = wrap && wrap.querySelector('button');
  if (!button) return;
  button.addEventListener('click', function () {
    // rot13(atob(...)) — obfuscation against address scrapers, as before
    var rot13 = function (message) {
      return message.replace(/[a-z]/gi, function (letter) {
        return String.fromCharCode(
          letter.charCodeAt(0) + (letter.toLowerCase() <= 'm' ? 13 : -13)
        );
      });
    };
    var email = rot13(atob('cGJhZ25wZ0BndXJlbi1yYXR2YXJyZXZhdC5wYno='));
    wrap.textContent = '';
    var link = document.createElement('a');
    link.className = 'email-address';
    link.href = 'mailto:' + email;
    link.textContent = email;
    wrap.append('Feel free to contact me at ', link);
  });
})();
