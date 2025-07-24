<template>
  <div class="siteBox">
    <div class="actions">
      <div class="siteAction"></div>
      <div class="siteAction"></div>
    </div>
    <slot></slot>
    <div class="actions">
      <div class="siteAction"></div>
      <div class="siteAction"></div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'SiteBox',
}
</script>
