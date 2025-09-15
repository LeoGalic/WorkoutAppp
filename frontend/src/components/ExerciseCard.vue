<template>
  <v-card class="mx-auto" max-width="360" elevation="2">
    <v-img :src="img" height="180" class="rounded-t"></v-img>

    <v-card-title class="text-truncate">{{ exercise.title }}</v-card-title>
    <v-card-subtitle class="text-capitalize">{{ exercise.bodyPart }}</v-card-subtitle>

    <v-card-text>
      <div class="text--secondary" v-html="short(exercise.instructions)"></div>
    </v-card-text>

    <v-card-actions>
      <v-btn text small @click="$emit('open', exercise)">Open</v-btn>
      <v-spacer />
      <v-btn text small @click="$emit('edit', exercise)">Edit</v-btn>
      <v-btn text small color="red" @click="$emit('delete', exercise)">Delete</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ exercise: Object })

function extractYoutubeId(url) {
  if (!url) return null
  const m = url.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/)
  return m ? m[1] : null
}

const img = computed(() => {
  const base = import.meta.env.VITE_SERVER_URL || ''
  if (props.exercise.coverImage) {
    return props.exercise.coverImage.startsWith('/uploads')
      ? (base + props.exercise.coverImage)
      : props.exercise.coverImage
  }
  const id = extractYoutubeId(props.exercise.videoUrl)
  if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`
  return 'https://via.placeholder.com/640x360?text=No+Image'
})
function short(text) {
  if (!text) return ''
  return text.length > 140 ? text.slice(0, 140) + '...' : text
}
</script>

<style scoped>
.text-truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
