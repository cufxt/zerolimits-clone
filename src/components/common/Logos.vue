<script setup lang="ts"></script>

<template>
  <div class="logos-wrapper">
    <div class="logo-wrapper">
      <img src="@/assets/images/logos/sprite.svg" alt="sprite" />
    </div>

    <span class="logo-divider">
      <img src="@/assets/icons/logoDivider.svg" alt="logo-divider" />
    </span>

    <div class="logo-wrapper">
      <img src="@/assets/images/logos/marvel.webp" alt="marvel" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.logos-wrapper {
  display: flex;
  align-items: center;
  gap: v(12);
  margin-bottom: v(20);

  .logo-wrapper {
    width: v(64);

    &:last-child {
      width: v(80);
    }

    img {
      width: 100%;
    }
  }

  .logo-divider {
    width: v(6);
    height: v(6);
  }
}
</style>
