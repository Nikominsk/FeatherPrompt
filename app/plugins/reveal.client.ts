export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el, binding) {
      const delay = typeof binding.value === 'number'
        ? binding.value
        : (binding.value?.delay ?? 0)

      requestAnimationFrame(() => {
        el.classList.add('will-reveal')
        if (delay) el.style.transitionDelay = `${delay}ms`

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              el.classList.add('is-revealed')
              observer.disconnect()
            }
          },
          { threshold: 0.07, rootMargin: '0px 0px -48px 0px' }
        )
        observer.observe(el)
      })
    }
  })
})
