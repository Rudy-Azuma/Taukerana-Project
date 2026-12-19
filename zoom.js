document.querySelectorAll('.lightbox img').forEach(function (img) {
  var base; 

  img.addEventListener('click', function (e) {
    e.preventDefault(); 
    if (!img.classList.contains('zoom')) {
      base = img.getBoundingClientRect(); // mede antes de dar zoom
      mover(e);
    }
    img.classList.toggle('zoom');
  });

  img.addEventListener('mousemove', function (e) {
    if (img.classList.contains('zoom')) mover(e);
  });

  function mover(e) {
    var x = (e.clientX - base.left) / base.width * 100;
    var y = (e.clientY - base.top) / base.height * 100;
    x = Math.min(100, Math.max(0, x));
    y = Math.min(100, Math.max(0, y));
    img.style.transformOrigin = x + '% ' + y + '%';
  }
});

window.addEventListener('hashchange', function () {
  document.querySelectorAll('.lightbox img').forEach(function (i) {
    i.classList.remove('zoom');
  });
});