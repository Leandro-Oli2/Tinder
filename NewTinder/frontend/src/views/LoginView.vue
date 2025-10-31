<template>
  <div class="login-screen">
    <div class="login-box">
      <router-link to="/" class="back-arrow">←</router-link>
      <h2 class="title">Login</h2>
      <div class="logo-section">
        <h1 class="logo">
          Destined <span class="heart">❤</span>
        </h1>
        <p class="tagline">Online Dating App</p>
      </div>

      <form @submit.prevent="login">
        <div class="input-group">
          <input
            v-model="email"
            type="email"
            placeholder="Email"
            required
          />
        </div>

        <div class="input-group">
          <input
            v-model="password"
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <router-link to="/register" class="signup-link">Sign up</router-link>

        <button type="submit" class="continue-btn">Continue</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const store = useAuthStore();
const email = ref("");
const password = ref("");

const login = async () => {
  try {
    await store.login(email.value, password.value);
    router.push("/home");
  } catch (err) {
    alert("Erro ao fazer login");
  }
};
</script>

<style scoped>
.login-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at top, #1c0033 0%, #2a0048 60%, #000 100%);
  color: white;
  font-family: "Poppins", sans-serif;
}


.login-box {
  width: 360px;
  background: linear-gradient(180deg, rgba(25, 0, 50, 0.85), rgba(10, 0, 25, 0.9));
  padding: 2.5rem;
  border-radius: 25px;
  text-align: center;
  box-shadow: 0 0 30px rgba(255, 0, 120, 0.2);
  position: relative;
}


.back-arrow {
  position: absolute;
  top: 20px;
  left: 20px;
  font-size: 1.2rem;
  cursor: pointer;
  opacity: 0.8;
  color: white;
}

.title {
  margin-bottom: 1.2rem;
  font-weight: 600;
}

.logo-section {
  margin-bottom: 2rem;
}
.logo {
  font-size: 1.6rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.5px;
}
.heart {
  color: #ff2a6d;
}
.tagline {
  font-size: 0.85rem;
  opacity: 0.7;
}


.input-group {
  margin-bottom: 1rem;
}
.input-group input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 25px;
  background: transparent;
  color: #fff;
  font-size: 0.9rem;
  outline: none;
  transition: 0.3s;
}
.input-group input:focus {
  border-color: #ff2a6d;
  box-shadow: 0 0 10px rgba(255, 42, 109, 0.4);
}


.signup-link {
  display: block;
  margin-top: 0.5rem;
  color: #ff2a6d;
  font-size: 0.9rem;
  text-decoration: none;
  transition: 0.3s;
}
.signup-link:hover {
  text-decoration: underline;
}

.continue-btn {
  width: 100%;
  margin-top: 1.5rem;
  background: linear-gradient(90deg, #ff2a6d, #ff6a00);
  border: none;
  padding: 12px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  color: #fff;
  transition: 0.3s;
}
.continue-btn:hover {
  transform: scale(1.03);
  box-shadow: 0 0 15px #ff2a6d;
}
</style>
