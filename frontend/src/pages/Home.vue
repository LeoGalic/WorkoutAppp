<template>
                        
  <div>
    <!-- top: search + add -->
    <v-row align="center" class="mb-4">
      <v-col cols="12" md="6">
        <v-text-field v-model="q" label="Search exercises..." @keyup.enter="page = 1" clearable />
      </v-col>
      <v-col cols="12" md="6" class="text-right">
        <v-btn color="primary" class="ma-2" @click="openForm()">Add Exercise</v-btn>
      </v-col>
    </v-row>

    <!-- chips filter -->
    <v-row class="mb-4">
      <v-col cols="12">
        <v-chip
          v-for="bp in bodyParts"
          :key="bp"
          class="ma-1"
          :variant="selected === bp ? 'tonal' : 'outlined'"
          @click="select(bp)"
          style="cursor:pointer"
        >
          {{ bp === 'all' ? 'All' : capitalize(bp) }}
        </v-chip>
      </v-col>
    </v-row>

    <!-- exercises grid -->
    <v-row>
      <v-col v-for="ex in displayed" :key="ex.id" cols="12" sm="6" md="4">
        <ExerciseCard :exercise="ex" @open="showExercise" @edit="openForm" @delete="confirmDelete" />
      </v-col>

      <v-col cols="12" v-if="displayed.length === 0">
        <v-alert type="info">No exercises found for selected filter / search.</v-alert>
      </v-col>
    </v-row>

    <!-- pagination controls -->
    <v-row align="center" class="mt-6">
      <v-col cols="12" class="d-flex justify-center">
        <v-btn :disabled="page === 1" @click="prevPage">Prev</v-btn>
        <div class="mx-4 align-center">Page {{ page }} / {{ totalPages }}</div>
        <v-btn :disabled="page >= totalPages" @click="nextPage">Next</v-btn>
      </v-col>
    </v-row>

    <!-- detail dialog -->
    <v-dialog v-model="showDetail" max-width="900">
      <v-card>
        <v-card-title>{{ detail.title }}</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-img :src="detailImage(detail)" height="300" />
            </v-col>
            <v-col cols="12" md="6">
              <div><strong>Body part:</strong> {{ detail.bodyPart }}</div>
              <div class="my-3"><strong>Instructions</strong><div v-html="detail.instructions"></div></div>
              <div v-if="detail.videoUrl" class="mt-4">
                <iframe :src="embedUrl(detail.videoUrl)" width="100%" height="240" frameborder="0" allowfullscreen></iframe>
              </div>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="showDetail = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- add / edit dialog -->
    <v-dialog v-model="showForm" max-width="720">
      <v-card>
        <v-card-title>{{ editing ? 'Edit' : 'Add' }} exercise</v-card-title>
        <v-card-text>
          <v-form ref="formRef" lazy-validation>
            <v-text-field v-model="form.title" label="Title" :rules="[v => !!v || 'Title required']" />
            <v-select v-model="form.bodyPart" :items="bodyPartsFiltered" label="Body part" />
            <v-text-field v-model="form.videoUrl" label="YouTube video URL (optional)" />
            <v-textarea v-model="form.instructions" label="Instructions / steps" rows="3" />
            <v-file-input v-model="file" label="Cover image (optional)" accept="image/*" show-size />
            <div v-if="form.coverImagePreview" class="mt-2">
              <v-img :src="form.coverImagePreview" height="140" />
            </div>
          </v-form>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn text @click="showForm = false">Cancel</v-btn>
          <v-btn color="primary" @click="save">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.show" timeout="2500">{{ snackbar.text }}</v-snackbar>
  </div>

</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import ExerciseCard from '../components/ExerciseCard.vue'
import { Exercises } from '../utils/api'

// ----- UI state -----
const bodyParts = ['all','chest','back','legs','arms','shoulders','core']
const selected = ref('all')
const q = ref('')
const perPage = ref(6) // backend limit
const page = ref(1)

const exercises = ref([])   // trenutna stranica podataka
const total = ref(0)

const showForm = ref(false)
const showDetail = ref(false)
const editing = ref(null)
const detail = reactive({})

const snackbar = reactive({ show:false, text:'' })
const file = ref(null)
const formRef = ref(null)
const form = reactive({
  title:'',
  bodyPart:'chest',
  videoUrl:'',
  instructions:'',
  coverImagePreview:''
})

// ----- helpers -----
function showSnack(t){ snackbar.text = t; snackbar.show = true }
function capitalize(s){ return s.charAt(0).toUpperCase() + s.slice(1) }
const bodyPartsFiltered = bodyParts.filter(b => b !== 'all')

// youtube embed
function extractYoutubeId(url){
  if (!url) return null
  const m = url.match(/(?:v=|\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{6,})/)
  return m ? m[1] : null
}
function embedUrl(url){ const id = extractYoutubeId(url); return id ? `https://www.youtube.com/embed/${id}` : '' }
function detailImage(ex){ return ex.coverImage || (ex.videoUrl ? `https://img.youtube.com/vi/${extractYoutubeId(ex.videoUrl)}/hqdefault.jpg` : 'https://via.placeholder.com/640x360?text=No+Image') }

// ----- API load -----
async function load(){
  const params = {
    bodyPart: selected.value !== 'all' ? selected.value : undefined,
    q: q.value || undefined,
    page: page.value,
    limit: perPage.value
  }
  try {
    const res = await Exercises.list(params)
    total.value = res.total
    exercises.value = res.data
  } catch (e) {
    alert(e?.response?.data?.message || 'Greška pri učitavanju vježbi')
  }
}
onMounted(load)

// pretraga na Enter je već u template; promjena filtera/paginacije:
function select(bp){ selected.value = bp; page.value = 1; load() }
function prevPage(){ if (page.value>1){ page.value--; load() } }
function nextPage(){ if (page.value < totalPages.value){ page.value++; load() } }
const totalPages = computed(() => Math.max(1, Math.ceil(total.value / perPage.value)))
const displayed = computed(() => exercises.value) // već su paginirane sa servera

// ----- add / edit -----
function openForm(ex = null){
  editing.value = ex
  if (ex){
    form.title = ex.title
    form.bodyPart = ex.bodyPart
    form.videoUrl = ex.videoUrl
    form.instructions = ex.instructions
    form.coverImagePreview = ex.coverImage || ''
  } else {
    form.title = ''
    form.bodyPart = 'chest'
    form.videoUrl = ''
    form.instructions = ''
    form.coverImagePreview = ''
  }
  file.value = null
  showForm.value = true
}

// radi preview slike u formi
watch(file, async () => {
  const f = Array.isArray(file.value) ? file.value[0] : file.value
  if (!f) { form.coverImagePreview = ''; return }
  form.coverImagePreview = await readFileAsDataURL(f)
})
function readFileAsDataURL(f){
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = e => resolve(e.target.result)
    r.onerror = reject
    r.readAsDataURL(f)
  })
}

async function save() {
  if (!form.title) {
    showSnack('Naziv vježbe je obavezan')
    return
  }
  try {
    const payload = {
      title: form.title,
      bodyPart: form.bodyPart,
      videoUrl: form.videoUrl,
      instructions: form.instructions,
      file: Array.isArray(file.value) ? file.value[0] : file.value
    }

    if (editing.value) {
      const updated = await Exercises.update(editing.value.id, payload)
      const idx = exercises.value.findIndex(e => e.id === editing.value.id)
      if (idx !== -1) exercises.value[idx] = updated
      showSnack('Vježba ažurirana')
    } else {
      const created = await Exercises.create(payload)
      exercises.value.unshift(created)
      total.value += 1
      showSnack('Vježba dodana')
    }
    showForm.value = false
  } catch (e) {
    showSnack(e?.response?.data?.message || 'Greška — provjeri prijavu ili server')
  }
}

async function confirmDelete(ex) {
  if (!confirm(`Obrisati "${ex.title}"?`)) return
  try {
    await Exercises.remove(ex.id)
    exercises.value = exercises.value.filter(e => e.id !== ex.id)
    total.value = Math.max(0, total.value - 1)
    showSnack('Vježba obrisana')
  } catch (e) {
    showSnack(e?.response?.data?.message || 'Greška pri brisanju')
  }
}

</script>
