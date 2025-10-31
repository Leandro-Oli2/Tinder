<template>
  <teleport to="body">
    <div v-if="show" class="overlay" @click.self="close">
      <div class="modal">
        <div class="rings"></div>

        <h2 class="title">Congrats!</h2>
        <p class="subtitle">It’s a Match!</p>
        <p class="desc">
          {{ partnerName }} & You both liked each other
        </p>

        <div class="cta">
          <button class="primary" @click="goChat">
            <span class="icon">💬</span>
            Start Conversation
          </button>
          <button class="ghost" @click="close">Keep Dating</button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import { onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  show: { type: Boolean, default: false },
  partnerName: { type: String, default: "Your Match" },
});

const emit = defineEmits(["close", "go-chat"]);

const close = () => emit("close");
const goChat = () => emit("go-chat");

const onKey = (e) => { if (e.key === "Escape") close(); };
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, .55);
  backdrop-filter: blur(2px);
  display: grid;
  place-items: center;
  z-index: 9999;
}

.modal {
  position: relative;
  width: min(420px, 92vw);
  padding: 28px 22px 22px;
  border-radius: 22px;
  text-align: center;
  color: #fff;
  font-family: "Poppins", sans-serif;
  background: linear-gradient(180deg, #21013f 0%, #0d001c 100%);
  box-shadow: 0 20px 60px rgba(0,0,0,.5), inset 0 0 0 1px rgba(255,255,255,.06);
  overflow: hidden;
  animation: pop .18s ease-out;
}

@keyframes pop { from { transform: scale(.96); opacity: .8; } to { transform: scale(1); opacity: 1; } }

.rings::before,
.rings::after {
  content: "";
  position: absolute;
  inset: -60px -60px auto -60px;
  height: 320px;
  border-radius: 50%;
  background:
    radial-gradient(closest-side, rgba(255, 42, 109, .15), transparent 70%) 60% -10% / 60% 60% no-repeat,
    radial-gradient(closest-side, rgba(110, 60, 255, .18), transparent 70%) 0% 0% / 70% 70% no-repeat;
  pointer-events: none;
  filter: blur(.3px);
}
.rings::after {
  inset: auto -40px -80px -40px;
  height: 260px;
  background:
    radial-gradient(closest-side, rgba(255, 125, 0, .14), transparent 70%) 90% 100% / 60% 60% no-repeat,
    radial-gradient(closest-side, rgba(145, 71, 255, .16), transparent 70%) 10% 100% / 60% 60% no-repeat;
}

.title {
  font-size: 1.8rem;
  margin: 8px 0 2px;
  font-weight: 800;
  letter-spacing: .2px;
}
.subtitle {
  font-size: 1.05rem;
  opacity: .9;
  margin: 0 0 4px;
}
.desc {
  font-size: .92rem;
  opacity: .85;
  margin: 0 0 18px;
}

.cta {
  display: grid;
  gap: 10px;
  margin-top: 6px;
}
.primary {
  background: linear-gradient(90deg, #ff2a6d, #ff6a00);
  color: #fff;
  border: none;
  padding: 12px 14px;
  border-radius: 14px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 0 18px rgba(255, 60, 130, .25);
  transition: transform .15s ease, box-shadow .2s ease;
}
.primary:hover { transform: translateY(-1px); box-shadow: 0 0 22px rgba(255, 60, 130, .35); }
.ghost {
  background: transparent;
  color: #d6c1ff;
  border: none;
  padding: 10px 12px;
  font-weight: 700;
  cursor: pointer;
  opacity: .95;
}
.icon { font-size: 1.1rem; }
</style>
