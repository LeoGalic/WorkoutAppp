<template>
  <v-container fluid class="fill-height d-flex align-center justify-center landing">
    <v-row class="w-100" align="center" justify="space-between">
      <!-- lijevo: tekst -->
      <v-col cols="12" md="6" class="text-center text-md-left">
        <h1 class="display-2 font-weight-bold mb-6">
          A Healthy Mind <br /> In A Healthy <span class="highlight">Body</span>
        </h1>
        <p class="subtitle-1 mb-8">
          Choose a body part and get curated exercises with video demos and cover images.
        </p>
        <v-btn color="primary" size="x-large" class="px-10" rounded="lg" @click="$router.push('/vjezbe')">
          Start Training
        </v-btn>
      </v-col>

      <!-- desno: slika -->
      <v-col cols="12" md="6" class="d-flex justify-center mt-8 mt-md-0">
        <v-img
          src="https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg"
          alt="Fitness"
          height="420"
          width="700"
          class="rounded-xl"
          cover
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.landing {
  background: linear-gradient(135deg, #c9d7f6 0%, #0553c0 100%);
  color: #fff;
  padding: 80px 24px;
  min-height: 80vh;
  border-radius: 18px;
}
.display-2 { font-weight: 800; line-height: 1.15; }
.highlight { color: #ffd600; }
.subtitle-1 { color: #f1f1f1; }
</style>
