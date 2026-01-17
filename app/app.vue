<template>
  <div class="min-h-screen relative overflow-hidden">
    <!-- Decorative Blob - Top Left -->
    <div
      class="fixed pointer-events-none opacity-30 hidden md:block animate-blob"
      style="top: -120px; left: -120px"
    >
      <svg width="600" height="600" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(300,300)">
          <path
            d="M150,-200C180,-170,180,-100,170,-50C160,0,140,40,110,70C80,100,40,120,-10,130C-60,140,-120,140,-160,110C-200,80,-220,20,-220,-50C-220,-120,-200,-200,-150,-220C-100,-240,120,-230,150,-200Z"
            fill="url(#gradient1)"
          />
        </g>
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ff8a65; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffb74d; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Decorative Blob - Top Right -->
    <div
      class="fixed pointer-events-none opacity-30 hidden lg:block animate-blob animation-delay-2000"
      style="top: -140px; right: -140px"
    >
      <svg width="500" height="500" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(250,250)">
          <path
            d="M120,-140C150,-120,165,-70,170,-20C175,30,170,80,145,120C120,160,75,190,20,200C-35,210,-90,200,-130,170C-170,140,-195,90,-200,30C-205,-30,-190,-100,-150,-130C-110,-160,90,-160,120,-140Z"
            fill="url(#gradient2)"
          />
        </g>
        <defs>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ffb3ba; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffc6d3; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Decorative Blob - Bottom Left -->
    <div
      class="fixed pointer-events-none opacity-25 hidden md:block animate-blob animation-delay-4000"
      style="bottom: -130px; left: -130px"
    >
      <svg width="450" height="450" viewBox="0 0 450 450" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(225,225)">
          <path
            d="M100,-120C130,-90,150,-50,160,-5C170,40,170,85,145,115C120,145,70,160,15,165C-40,170,-95,165,-130,135C-165,105,-180,50,-180,-10C-180,-70,-165,-135,-130,-160C-95,-185,70,-150,100,-120Z"
            fill="url(#gradient3)"
          />
        </g>
        <defs>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ffcc80; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffe0b2; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Decorative Blob - Bottom Right -->
    <div
      class="fixed pointer-events-none opacity-30 hidden lg:block animate-blob animation-delay-1000"
      style="bottom: -160px; right: -160px"
    >
      <svg width="550" height="550" viewBox="0 0 550 550" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(275,275)">
          <path
            d="M140,-170C175,-140,190,-80,185,-25C180,30,155,80,120,115C85,150,40,170,-15,185C-70,200,-140,210,-180,180C-220,150,-230,80,-225,15C-220,-50,-200,-110,-165,-145C-130,-180,105,-200,140,-170Z"
            fill="url(#gradient4)"
          />
        </g>
        <defs>
          <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ff9e80; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffab91; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Mobile blob decoration -->
    <div
      class="fixed pointer-events-none opacity-20 md:hidden animate-blob animation-delay-3000"
      style="top: -150px; right: -150px"
    >
      <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(150,150)">
          <path
            d="M80,-95C100,-75,110,-45,115,-10C120,25,120,60,100,85C80,110,40,125,-5,130C-50,135,-100,130,-125,100C-150,70,-150,15,-140,-35C-130,-85,-110,-130,-80,-145C-50,-160,60,-115,80,-95Z"
            fill="url(#gradient5)"
          />
        </g>
        <defs>
          <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: #ffb3ba; stop-opacity: 1" />
            <stop offset="100%" style="stop-color: #ffd3a5; stop-opacity: 1" />
          </linearGradient>
        </defs>
      </svg>
    </div>

    <div class="relative z-10">
      <NuxtPage />
    </div>
  </div>
</template>

<style>
  @keyframes blob {
    0%,
    100% {
      transform: scale(1) rotate(0deg);
    }
    25% {
      transform: scale(1.05) rotate(2deg);
    }
    50% {
      transform: scale(0.95) rotate(-2deg);
    }
    75% {
      transform: scale(1.02) rotate(1deg);
    }
  }

  .animate-blob {
    animation: blob 20s ease-in-out infinite;
  }

  .animate-blob > svg {
    filter: blur(0px);
    transition: filter 0.3s ease;
  }

  .animation-delay-1000 {
    animation-delay: 1s;
  }

  .animation-delay-2000 {
    animation-delay: 2s;
  }

  .animation-delay-3000 {
    animation-delay: 3s;
  }

  .animation-delay-4000 {
    animation-delay: 4s;
  }
</style>
