<script setup>
defineProps({ title: String, steps: Array })
</script>
<template>
  <figure class="guide-route">
    <figcaption>{{ title }}</figcaption>
    <ol>
      <li v-for="([label, detail], index) in steps" :key="label">
        <span class="guide-stop" aria-hidden="true">{{ index + 1 }}</span>
        <strong>{{ label }}</strong>
        <span>{{ detail }}</span>
      </li>
    </ol>
  </figure>
</template>
