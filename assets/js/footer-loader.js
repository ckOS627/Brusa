// footer-loader.js
(function(){
  function loadFooter() {
    const placeholder = document.getElementById('site-footer');
    if(!placeholder) return;
    const includePath = placeholder.dataset.include;
    if(!includePath) return;
    fetch(includePath)
      .then(res => {
        if(!res.ok) throw new Error('Não foi possível carregar o footer');
        return res.text();
      })
      .then(html => {
        placeholder.innerHTML = html;
        // atualiza o ano
        const yearEl = placeholder.querySelector('#footer-year');
        if(yearEl) yearEl.textContent = new Date().getFullYear();
      })
      .catch(err => {
        console.warn('Erro ao carregar footer:', err);
      });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', loadFooter);
  } else loadFooter();
})();
