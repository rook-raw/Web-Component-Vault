/* Rook Barber Navigation JS */
(function(){
  var header = document.getElementById('rbHeader');
  var overlay = document.getElementById('rbOverlay');
  var toggle = document.getElementById('rbMenuToggle');
  var overlayClose = document.getElementById('rbOverlayClose');
  var backTop = document.getElementById('rbBackToTop');
  var scrolled = false;

  function closeMenu(){
    if(toggle) toggle.classList.remove('active');
    if(overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function openMenu(){
    if(toggle) toggle.classList.add('active');
    if(overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  if(header){
    window.addEventListener('scroll', function(){
      if(window.scrollY > 50 && !scrolled){
        header.classList.add('scrolled');
        scrolled = true;
      } else if(window.scrollY <= 50 && scrolled){
        header.classList.remove('scrolled');
        scrolled = false;
      }
    });
  }

  if(toggle && overlay){
    toggle.addEventListener('click', function(){
      if(overlay.classList.contains('open')){
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if(overlayClose){
    overlayClose.addEventListener('click', function(){
      closeMenu();
    });
  }

  if(overlay){
    overlay.addEventListener('click', function(e){
      if(e.target === overlay){
        closeMenu();
      }
    });
  }

  if(backTop){
    backTop.addEventListener('click', function(){
      window.scrollTo({top: 0, behavior: 'smooth'});
    });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && overlay && overlay.classList.contains('open')){
      closeMenu();
    }
  });

  if(overlay){
    var links = overlay.querySelectorAll('a');
    for(var i = 0; i < links.length; i++){
      links[i].addEventListener('click', function(){
        closeMenu();
      });
    }
  }
})();
