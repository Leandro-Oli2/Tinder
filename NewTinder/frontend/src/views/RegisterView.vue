<template>
  <div class="register-container">
    <div class="register-card">
      <h2>Create Account</h2>
      <p class="subtitle">Fill in your details to start</p>

      <div class="avatar">
        <img :src="photoUrl || 'https://i.pravatar.cc/150?img=5'" alt="Avatar" />
      </div>

      <form @submit.prevent="register">
        <div class="input-group">
          <label>Name</label>
          <input v-model="name" type="text" placeholder="Enter your name" required />
        </div>

        <div class="input-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="Enter your email" required />
        </div>

        <div class="input-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="Enter your password" required />
        </div>

        <div class="input-group">
          <label>Bio</label>
          <input v-model="bio" type="text" placeholder="Tell us about yourself" />
        </div>

        <div class="input-group">
          <label>Photo URL</label>
          <input v-model="photoUrl" type="url" placeholder="Paste your photo link" />
        </div>

        <button type="submit" class="continue-btn">Continue</button>
      </form>

      <p class="bottom-text">
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const store = useAuthStore();

const name = ref("");
const email = ref("");
const password = ref("");
const bio = ref("");
const photoUrl = ref("");

const register = async () => {
  try {
    await store.register({
      name: name.value,
      email: email.value,
      password: password.value,
      bio: bio.value,
      photoUrl: photoUrl.value,
    });
    router.push("/home");
  } catch (err) {
    alert("Erro ao cadastrar");
  }
};
</script>

<style scoped>
/* Fundo ocupando a tela inteira */
.register-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(160deg, #1a0033, #4b006e, #7303c0);
  background-repeat: no-repeat;
  background-size: cover;
  overflow: hidden;
}

/* Card principal */
.register-card {
  background: linear-gradient(180deg, #1b0034 0%, #2b004e 100%);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 0 30px rgba(255, 0, 150, 0.3);
  width: 380px;
  color: #fff;
  text-align: center;
  font-family: "Poppins", sans-serif;
}

/* Avatar */
.avatar {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 1rem auto;
}
.avatar img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 3px solid #ff2a6d;
  object-fit: cover;
}

/* Inputs */
.input-group {
  text-align: left;
  margin-bottom: 1rem;
}
.input-group label {
  display: block;
  font-size: 0.85rem;
  color: #ff2a6d;
  margin-bottom: 4px;
}
.input-group input {
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  outline: none;
}
.input-group input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

/* Botão */
.continue-btn {
  width: 100%;
  margin-top: 1rem;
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

/* Texto inferior */
.bottom-text {
  margin-top: 1rem;
  font-size: 0.9rem;
}
.bottom-text a {
  color: #ff2a6d;
  text-decoration: none;
  font-weight: bold;
}
.subtitle {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 1rem;
}
</style>
 