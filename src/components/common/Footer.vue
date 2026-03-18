<script setup lang="ts"></script>

<template>
  <div class="footer">
    <div class="logo-wrapper">
      <img src="@/assets/images/logos/sprite.svg" alt="sprite" />
    </div>

    <div class="logo-wrapper">
      <img src="@/assets/images/logos/marvel.webp" alt="marvel" />
    </div>

    <p class="title">Sprite Zero Sugar® | © MARVEL</p>
  </div>
</template>

<style lang="scss" scoped>
.footer {
  --c-border-color: rgba(255, 255, 255, 0.2);

  position: fixed;
  right: v(16);
  bottom: v(16);
  width: fit-content;
  height: v(31);
  display: flex;
  align-items: center;
  border: 1px solid var(--c-border-color);
  z-index: var(--z-footer);

  .logo-wrapper {
    display: flex;
    align-items: center;
    height: 100%;
    border-right: 1px solid var(--c-border-color);

    &:first-child {
      padding: v(1.5) v(8);
    }

    &:nth-child(2) {
      padding: v(3.5) v(18);
    }

    img {
      width: auto;
      height: 100%;
    }
  }

  .title {
    padding: 0 v(10);
    display: flex;
    align-items: center;
    opacity: 0.5;
    font-weight: 400;
    font-size: v(6.9);
    letter-spacing: v(0.11);
    line-height: 1;
  }
}
</style>
