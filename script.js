document.addEventListener("DOMContentLoaded", () => {
  const AOS = window.AOS 
  if (AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    })
  }


  const mobileMenuToggle = document.getElementById("mobileMenuToggle")
  const navMenu = document.getElementById("navMenu")

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")

      const spans = mobileMenuToggle.querySelectorAll("span")
      if (navMenu.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translate(7px, 7px)"
        spans[1].style.opacity = "0"
        spans[2].style.transform = "rotate(-45deg) translate(7px, -7px)"
      } else {
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      }
    })

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
        const spans = mobileMenuToggle.querySelectorAll("span")
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      })
    })
  }

  const navbar = document.getElementById("navbar")
  if (navbar) {
    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset

      if (currentScroll > 100) {
        navbar.classList.add("scrolled")
      } else {
        navbar.classList.remove("scrolled")
      }
    })
  }

  const videoModal = document.getElementById("videoModal")
  const modalVideo = document.getElementById("modalVideo")
  const modalVideoTitle = document.getElementById("modalVideoTitle")
  const modalClose = document.getElementById("modalClose")
  const modalPrev = document.getElementById("modalPrev")
  const modalNext = document.getElementById("modalNext")
  const galleryCards = document.querySelectorAll(".gallery-card")

  const videos = [
    {
      src: "https://res.cloudinary.com/dupf3p2v5/video/upload/v1760803069/instagram_1760672235251_qwvyt7.mp4",
      title: "Full Basement Build",
    },
    {
      src: "https://res.cloudinary.com/dupf3p2v5/video/upload/v1760803066/instagram_1760672109177_sanlo2.mp4",
      title: "Dramatic Transformation",
    },
    {
      src: "https://res.cloudinary.com/dupf3p2v5/video/upload/v1760803271/ampliaci%C3%B3n_pared_8mm_rawd6k.mp4",
      title: "Custom Laundry Alignment",
    },
    {
      src: "https://res.cloudinary.com/dupf3p2v5/video/upload/v1760803257/atico_athrwy.mp4",
      title: "Walkthrough: Project Final",
    },
  ]

  let currentVideoIndex = 0

  function openModal(index) {
    currentVideoIndex = index
    const video = videos[currentVideoIndex]
    modalVideo.src = video.src
    modalVideoTitle.textContent = video.title
    videoModal.classList.add("active")
    document.body.style.overflow = "hidden"
    modalVideo.play()
  }

  function closeModal() {
    videoModal.classList.remove("active")
    modalVideo.pause()
    modalVideo.src = ""
    document.body.style.overflow = ""
  }

  function showPrevVideo() {
    currentVideoIndex = (currentVideoIndex - 1 + videos.length) % videos.length
    const video = videos[currentVideoIndex]
    modalVideo.src = video.src
    modalVideoTitle.textContent = video.title
    modalVideo.play()
  }

  function showNextVideo() {
    currentVideoIndex = (currentVideoIndex + 1) % videos.length
    const video = videos[currentVideoIndex]
    modalVideo.src = video.src
    modalVideoTitle.textContent = video.title
    modalVideo.play()
  }

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
      const videoIndex = Number.parseInt(card.getAttribute("data-video-index"))
      openModal(videoIndex)
    })
  })

  if (modalClose) {
    modalClose.addEventListener("click", closeModal)
  }

  if (modalPrev) {
    modalPrev.addEventListener("click", showPrevVideo)
  }

  if (modalNext) {
    modalNext.addEventListener("click", showNextVideo)
  }

  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeModal()
    }
  })

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("active")) {
      closeModal()
    }

    if (videoModal.classList.contains("active")) {
      if (e.key === "ArrowLeft") {
        showPrevVideo()
      } else if (e.key === "ArrowRight") {
        showNextVideo()
      }
    }
  })


  const container = document.getElementById("comparisonContainer")
  const afterImage = document.getElementById("afterImage")
  const divider = document.getElementById("divider")


  let isDragging = false

  function updateSlider(x) {
    if (!container) return 
    const rect = container.getBoundingClientRect()
    const position = Math.max(0, Math.min(x - rect.left, rect.width))
    const percentage = (position / rect.width) * 100

    afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`
    divider.style.left = `${percentage}%`
  }

  if (container) {
    container.addEventListener("mousedown", (e) => {
      isDragging = true
      updateSlider(e.clientX)
    })

    document.addEventListener("mousemove", (e) => {
      if (isDragging) {
        updateSlider(e.clientX)
      }
    })

    document.addEventListener("mouseup", () => {
      isDragging = false
    })


    container.addEventListener("touchstart", (e) => {
      isDragging = true
      e.preventDefault()
      updateSlider(e.touches[0].clientX)
    })

    document.addEventListener("touchmove", (e) => {
      if (isDragging) {
        e.preventDefault()
        updateSlider(e.touches[0].clientX)
      }
    })

    document.addEventListener("touchend", () => {
      isDragging = false
    })

    if (container.offsetWidth > 0) {
      const center = container.getBoundingClientRect().left + container.offsetWidth / 2
      updateSlider(center)
    }
  }
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  window.addEventListener("scroll", () => {
    let current = ""
    const sections = document.querySelectorAll("section[id]")

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      if (window.pageYOffset >= sectionTop - 300) {
        current = section.getAttribute("id")
      }
    })

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active")
      }
    })
  })
})
