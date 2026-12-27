if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', {scope:'./',updateViaCache:'none'}).catch(() => {
      const toast = document.getElementById('toast')
      toast.textContent = document.documentElement.lang === 'ja' ? 'オフライン用の保存には HTTPS が必要です。' : 'Offline storage is unavailable. Check your HTTPS connection.'
      toast.className = 'visible'
      setTimeout(()=>toast.className='',4500)
    })
  })
}
