<template>
  <span class="bg-wrapper">
    <svg viewBox="0 0 200 59" fill="none" xmlns="http://www.w3.org/2000/svg" class="blur black">
      <path
        fill="#000"
        d="m190 53.5h-173.7c-.5 0-1-.2-1.4-.6l-8.3-8.3c-.4-.4-.6-.9-.6-1.4v-29.7-3.5c0-2.2 1.8-4 4-4h173.7c.5 0 1 .199 1.4.6l8.3 8.3c.4.4.6.9.6 1.4v29.7 3.5c0 2.2-1.8 4-4 4"
      ></path>
    </svg>

    <svg viewBox="0 0 200 59" fill="none" xmlns="http://www.w3.org/2000/svg" class="blur green">
      <path
        fill="#00964d"
        d="m190 53.5h-173.7c-.5 0-1-.2-1.4-.6l-8.3-8.3c-.4-.4-.6-.9-.6-1.4v-29.7-3.5c0-2.2 1.8-4 4-4h173.7c.5 0 1 .199 1.4.6l8.3 8.3c.4.4.6.9.6 1.4v29.7 3.5c0 2.2-1.8 4-4 4"
      ></path>
    </svg>

    <span class="bg-lines" />

    <svg viewBox="0 0 200 59" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        opacity="0.2"
        d="M3.11712 47.5614L11.9772 56.7729C12.7313 57.5569 13.7722 58 14.8601 58H179.157C180.235 58 181.267 57.5652 182.02 56.7942L197.862 40.5655C198.592 39.8183 199 38.8155 199 37.7713V16.2043C199 15.1746 198.603 14.1846 197.891 13.4403L187.182 2.23607C186.427 1.44658 185.382 1 184.29 1H21.7104C20.7114 1 19.7487 1.37377 19.0114 2.04779L3.30102 16.4106C2.47214 17.1684 2 18.2397 2 19.3628V44.7885C2 45.8225 2.40036 46.8162 3.11712 47.5614Z"
        stroke="white"
      ></path>
    </svg>

    <svg viewBox="0 0 200 59" fill="none" xmlns="http://www.w3.org/2000/svg" class="green-outline">
      <g>
        <g filter="url(#filter_CYZ9B9CNC)">
          <path
            d="m190 53.5h-173.7c-.5 0-1-.2-1.4-.6l-8.3-8.3c-.4-.4-.6-.9-.6-1.4v-29.7-3.5c0-2.2 1.8-4 4-4h173.7c.5 0 1 .199 1.4.6l8.3 8.3c.4.4.6.9.6 1.4v29.7 3.5c0 2.2-1.8 4-4 4"
            stroke="white"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-dasharray="12 7 38 13 170 25 200 200"
            stroke-dashoffset="0"
          ></path>
        </g>
      </g>
    </svg>
  </span>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.bg-wrapper {
  position: relative;
  display: block;
  width: var(--width);
  height: var(--height);

  svg {
    position: absolute;
    inset: 0;

    &.blur {
      filter: blur(v(6));
      opacity: 0.4;
      transition: opacity 1s var(--ease-out);
    }
  }

  .bg-lines {
    position: absolute;
    top: 52%;
    left: 50%;
    display: block;
    transform: translate(-50%, -50%);
    height: calc(100% - v(10));
    width: calc(100% - v(5));
    background-image: linear-gradient(rgba(18, 18, 18, 1) v(0.8), transparent v(0.8));
    background-size: 100% v(2);
    border-radius: v(5);
    clip-path: polygon(0% 0%, 95% 0%, 100% 20%, 100% 100%, 15% 100%, 1% 89%);
    opacity: 0.4;
    will-change: transform;
  }

  .green-outline {
    filter: drop-shadow(0 0 v(4) var(--c-shadow-1)) drop-shadow(0 0 v(2) var(--c-shadow-2));
  }
}
</style>
