<template>
  <v-app>
    <v-app-bar color="primary" dark elevate-on-scroll>
      <v-toolbar-title style="cursor:pointer" @click="$router.push('/')">Workout</v-toolbar-title>
      <v-spacer />
      <v-btn variant="text" :to="{ name: 'Pocetna' }">Početna</v-btn>
      <v-btn variant="text" :to="{ name: 'Vjezbe' }">Vježbe</v-btn>

      <template v-if="!user">
        <v-btn variant="text" :to="{ name: 'Login' }">Prijava</v-btn>
        <v-btn variant="text" :to="{ name: 'Register' }">Registracija</v-btn>
      </template>
      <template v-else>
        <v-menu>
          <template #activator="{ props }">
            <v-btn v-bind="props">{{ user.name || user.email }}</v-btn>
          </template>
          <v-list>
            <v-list-item @click="logout">Odjava</v-list-item>
          </v-list>
        </v-menu>
      </template>
    </v-app-bar>

    <v-main>
      <v-container class="py-8">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { Auth } from './utils/api'

const user = ref(Auth.currentUser())

function logout() {
  Auth.logout()
  window.location.href = '/' // hard refresh
}
</script>
