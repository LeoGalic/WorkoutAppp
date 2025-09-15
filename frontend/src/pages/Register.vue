<template>
  <v-container class="d-flex justify-center align-center" style="min-height:70vh">
    <v-card class="pa-8" max-width="480" elevation="6">
      <h2 class="text-h5 font-weight-bold mb-6 text-center">Registracija</h2>

      <v-form ref="registerForm" v-model="valid">
        <v-text-field
          v-model="name"
          label="Ime (opcionalno)"
          variant="outlined"
          class="mb-3"
        />
        <v-text-field
          v-model="email"
          label="Email"
          type="email"
          variant="outlined"
          class="mb-3"
          :rules="[v => !!v || 'Email je obavezan']"
        />
        <v-text-field
          v-model="password"
          label="Lozinka"
          type="password"
          variant="outlined"
          class="mb-4"
          :rules="[v => v?.length >= 6 || 'Lozinka mora imati min 6 znakova']"
        />

        <v-btn color="primary" block class="mb-2" @click="submit">Kreiraj račun</v-btn>
      </v-form>

      <div class="text-center">
        Već imaš račun?
        <a href="#" @click.prevent="$router.push('/login')">Prijavi se</a>
      </div>
    </v-card>

    <v-snackbar v-model="snackbar.show" color="red" timeout="3000">
      {{ snackbar.text }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, reactive } from "vue"
import { Auth } from "../utils/api"

const name = ref("")
const email = ref("")
const password = ref("")
const valid = ref(false)
const snackbar = reactive({ show: false, text: "" })

async function submit() {
  if (!valid.value) {
    snackbar.text = "Popuni sve obavezne podatke"
    snackbar.show = true
    return
  }
  try {
    await Auth.register({ name: name.value, email: email.value, password: password.value })
    snackbar.text = "Registracija uspješna! Prijavljeni ste."
    snackbar.show = true
    window.location.href = "/vjezbe"
  } catch (e) {
    snackbar.text = e?.response?.data?.message || "Greška pri registraciji"
    snackbar.show = true
  }
}
</script>
