<template>
  <div class="matches-screen">
    <div class="matches-box">
      <header class="header">
        <button class="back" @click="$router.push('/home')" aria-label="Back">←</button>
        <div>
          <h1>Dating Matches</h1>
          <p class="subtitle">Check out lists of matches & keep enjoying</p>
        </div>
      </header>

      <section v-if="matches.length" class="list">
        <article v-for="m in matches" :key="m._id" class="item">
          <img :src="otherUser(m).photoUrl || fallback" class="avatar" alt="avatar" />
          <div class="meta">
            <h3 class="name">{{ otherUser(m).name }}</h3>
            <p class="desc">It's a match! You both liked each other</p>
            <p class="time">{{ formatDate(m.createdAt) }}</p>
          </div>
          <button class="more" aria-label="More">⋮</button>
        </article>
      </section>

      <p v-else class="empty">No matches yet.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../api/api";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();
const matches = ref([]);
const fallback = "https://i.pravatar.cc/120?u=default";

onMounted(async () => {
  try {
    const { data } = await api.get("/swipes", {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    matches.value = Array.isArray(data) ? data : [];
  } catch (e) {
    console.error("Erro ao buscar matches", e);
  }
});

const otherUser = (match) => {
  if (!match?.users?.length) return {};
  const mineId = auth.user?._id;
  return match.users.find((u) => u._id !== mineId) || match.users[0];
};

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return "";
  }
};
</script>

<style scoped>

.matches-screen {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, rgba(25, 0, 50, 0.85), rgba(10, 0, 25, 0.9));
  color: #fff;
  font-family: "Poppins", sans-serif;
}


.matches-box {
  width: 380px;
  max-height: 88vh;
  background: linear-gradient(180deg, rgba(25, 0, 50, 0.85), rgba(10, 0, 25, 0.9));
  border-radius: 25px;
  box-shadow: 0 0 30px rgba(255, 0, 120, 0.2);
  padding: 18px 16px 16px;
  overflow: hidden;       
  display: flex;
  flex-direction: column;
}


.header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 10px;
  padding: 0 4px;
}
.back {
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255,255,255,.25);
  border-radius: 10px;
  padding: 6px 10px;
  cursor: pointer;
}
h1 {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
}
.subtitle {
  margin: 2px 0 0;
  font-size: 0.85rem;
  opacity: 0.75;
}

.list {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;      
  padding-right: 4px;
}
.item {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
}
.item:hover {
  background: rgba(255,255,255,0.06);
}
.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255,255,255,0.8);
}
.meta { overflow: hidden; }
.name {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.desc {
  margin: 2px 0 0;
  font-size: 0.85rem;
  opacity: 0.8;
}
.time {
  margin: 2px 0 0;
  font-size: 0.78rem;
  opacity: 0.6;
}
.more {
  background: transparent;
  color: #fff;
  border: none;
  font-size: 20px;
  opacity: 0.8;
  cursor: pointer;
}

.empty {
  text-align: center;
  opacity: 0.75;
  margin-top: 16px;
}
</style>
