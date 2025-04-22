import { onMounted, onUnmounted, ref } from 'vue'
const imageSources: string[] = [
  new URL('@/assets/images/vilains/cruela.jpg', import.meta.url).href,
  new URL('@/assets/images/vilains/hades.jpg', import.meta.url).href,
  new URL('@/assets/images/vilains/hook.jpg', import.meta.url).href,
  new URL('@/assets/images/vilains/maleficient.png', import.meta.url).href,
  new URL('@/assets/images/vilains/medusa.jpg', import.meta.url).href,
]

export function photoCaroussel() {
  let index = 0
  let intervalId: number | null = null
  const isFading = ref(false)
  const vilainImage = ref<HTMLImageElement | null>(null)
  function setNextImage() {
    isFading.value = true
    setTimeout(() => {
      isFading.value = false
      index = (index + 1) % imageSources.length
      if (vilainImage.value) vilainImage.value.src = imageSources[index]
      else console.log('Image null')
    }, 500)
  }

  onMounted(() => {
    intervalId = setInterval(setNextImage, 4400)
  })

  onUnmounted(() => {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  })
  return { vilainImage, isFading }
}

export function showHostingPopUp() {
  const popUp = document.querySelector('.popUp') as HTMLDivElement
  if (popUp) popUp.style.display = 'flex'
}
