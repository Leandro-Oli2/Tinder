<template>
  <div class="home-screen">
    <header class="topbar">
      <div class="left">
        <button class="plus">＋</button>
        <span class="add-story">Add Story</span>
      </div>
      <div class="right">
        <button class="icon">🔔</button>
        <button class="icon">⚙️</button>
        <button class="logout-btn" @click="handleLogout" title="Sair">⎋</button>
      </div>
    </header>

    <section class="card-wrap" v-if="currentUser">
      <div class="stack-bg"></div>
      <div class="card">
        <button class="mini-btn">⌖</button>

        <div class="card-media">
          <img :src="currentUser.photoUrl || fallback" alt="profile" />
        </div>

        <div class="card-footer">
          <div class="avatar"></div>
          <div class="info">
            <h3>{{ currentUser.name }}</h3>
            <p>1.5 km away</p>
            <div class="dots">
              <span v-for="n in 4" :key="n" class="dot"></span>
            </div>
          </div>
          <button class="chat">💬</button>
        </div>
      </div>
    </section>

    <section v-else class="empty">
      <p>No more profiles around you.</p>
    </section>

    <section class="actions">
      <button class="act dislike" @click="skip" aria-label="Dislike">
        <img src="../assets/dont-like.png" alt="Dislike" class="btn-icon" />
      </button>

      <button class="act like" @click="like" aria-label="Like">
        <img src="../assets/like.png" alt="Like" class="btn-icon big" />
      </button>

      <button class="act superlike" @click="superLike" aria-label="Super Like">
        <img src="../assets/heart.png" alt="Super Like" class="btn-icon" />
      </button>
    </section>

    <nav class="bottom-nav">
      <button
        class="tab"
        :class="{ active: $route.path === '/home' }"
        @click="$router.push('/home')"
      >
        🏠
      </button>

      <button
        class="tab"
        :class="{ active: $route.path === '/matches' }"
        @click="$router.push('/matches')"
      >
        💬
      </button>
    </nav>

    <MatchModal
      :show="showMatch"
      :partnerName="lastLikedName"
      @close="showMatch = false"
      @go-chat="goToMatches"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import api from "../api/api";
import { useAuthStore } from "../stores/auth";
import MatchModal from "../components/MatchModal.vue";

const router = useRouter();
const auth = useAuthStore();

const users = ref([]);
const index = ref(0);
const fallback = "https://i.pravatar.cc/400?img=12";

const showMatch = ref(false);
const lastLikedName = ref("");

const currentUser = computed(() => users.value[index.value] || null);

onMounted(async () => {
  try {
    const res = await api.get("/users", {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    users.value = res.data || [];
  } catch {
    router.replace("/login");
  }
});

const nextCard = () => {
  if (index.value < users.value.length - 1) index.value++;
  else index.value = users.value.length;
};

const skip = () => nextCard();

const like = async () => {
  if (!currentUser.value) return;
  try {
    const res = await api.post(
      "/swipes",
      { toUserId: currentUser.value._id },
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );

    lastLikedName.value = currentUser.value.name || "Your Match";

    if (res.data?.match) {
      showMatch.value = true;
    }
    nextCard();
  } catch {
    alert("Erro ao curtir");
  }
};

const superLike = async () => {
  if (!currentUser.value) return;

  try {
    await api.post(
      "/swipes",
      { toUserId: currentUser.value._id }, 
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );

    alert("❤️ Superlike enviado!");
    nextCard();
  } catch (e) {
    console.error("SuperLike erro:", e.response?.data || e.message);
    alert("Erro ao enviar superlike");
    nextCard();
  }
};


const handleLogout = () => {
  auth.logout();
  router.replace("/login");
};

const goToMatches = () => {
  showMatch.value = false;
  router.push("/matches");
};
</script>

<style scoped>
.home-screen {
  position: fixed;
  inset: 0;
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  background: linear-gradient(180deg, #1b0034 0%, #0f001d 100%);
  color: #fff;
  font-family: "Poppins", sans-serif;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
}
.left { display: flex; align-items: center; gap: 10px; }
.add-story { font-weight: 600; opacity: 0.9; }
.right { display: flex; gap: 8px; }
.plus {
  background: linear-gradient(90deg, #ff2a6d, #ff6a00);
  border: none; color: #fff; font-weight: 800;
  border-radius: 12px; padding: 6px 10px; cursor: pointer;
}
.icon {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color:#fff; border-radius:12px; padding:6px 10px; cursor:pointer;
}
.logout-btn {
  background: linear-gradient(145deg, #ff3b3b, #c30000);
  border: none; color:#fff; border-radius:12px; padding:6px 10px;
  cursor: pointer; box-shadow: 0 0 10px rgba(255,59,59,.35);
}

.card-wrap { position: relative; display: grid; place-items: center; padding: 6px 16px 0; }
.stack-bg {
  position: absolute; width: 86%; height: 66%; border-radius: 24px;
  background: rgba(162, 81, 255, 0.25);
  filter: blur(.5px);
  transform: translateY(12px) scale(0.98);
}
.card {
  position: relative; width: 86%; max-width: 420px; height: 66%;
  background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
  border: 1.5px solid rgba(209,178,255,0.35);
  border-radius: 24px; box-shadow: 0 14px 40px rgba(0,0,0,0.35); overflow: hidden;
}
.mini-btn {
  position: absolute; right: 12px; top: 12px; background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.2); color:#fff; border-radius:10px; padding:6px 10px; cursor: pointer; z-index: 3;
}
.card-media { position: absolute; inset: 0 0 120px 0; overflow: hidden; }
.card-media img { width: 100%; height: 100%; object-fit: cover; }
.card-footer {
  position: absolute; left:0; right:0; bottom:0; height:120px;
  display:flex; align-items:center; gap:12px; padding:14px;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(10,0,25,.85) 25%, rgba(10,0,25,.95) 100%);
}
.avatar {
  width: 44px; height: 44px; border-radius: 50%;
  border: 3px solid rgba(255,255,255,.85);
  background: radial-gradient(circle at 30% 30%, #7533ff, #3a0c6d);
}
.info h3 { margin: 0; font-size: 1.05rem; font-weight: 700; }
.info p { margin: 2px 0 6px; opacity: .75; font-size: .85rem; }
.dots { display: flex; gap: 6px; }
.dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; opacity: .35; }
.chat {
  margin-left: auto; background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.2); color:#fff; border-radius: 12px; padding: 8px 10px; cursor: pointer;
}

.actions{
  display:flex; justify-content:center; align-items:center; gap:28px;
  padding: 20px 0 25px;
}
.act{
  width:68px; height:68px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  border:none; cursor:pointer; transition: transform .2s ease, box-shadow .3s ease;
}
.act:hover{ transform: scale(1.08); }
.dislike{
  background: radial-gradient(circle at top left, #ff3d3d, #a80000);
  box-shadow: 0 0 20px rgba(255,60,60,.45);
}
.like{
  background: radial-gradient(circle at top left, #3aff74, #00b442);
  box-shadow: 0 0 20px rgba(40,255,120,.5);
  width: 80px; height: 80px;
}
.superlike{
  background: radial-gradient(circle at top left, #ff9b00, #ff4500);
  box-shadow: 0 0 20px rgba(255,150,60,.5);
}
.btn-icon{ width:32px; height:32px; object-fit:contain; filter: drop-shadow(0 0 5px rgba(255,255,255,.35)); transition: transform .15s ease; }
.btn-icon.big{ width:40px; height:40px; }
.act:active .btn-icon{ transform: scale(.9); }

.bottom-nav{
  display:flex; align-items:center; justify-content:space-around;
  padding: 10px 12px 16px; border-top: 1px solid rgba(255,255,255,.06);
}
.tab{ background:transparent; color:#fff; opacity:.75; border:none; cursor:pointer; font-size:18px; }
.tab.active{ opacity:1 }

.empty{ display:grid; place-items:center; padding:32px; opacity:.8; }
</style>
