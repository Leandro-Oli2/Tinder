<template>
  <div class="welcome-screen">
    <div class="ring-container">
      <div class="rotating-ring"></div>

      <span class="bubble pink"></span>
      <span class="bubble purple"></span>
      <span class="bubble orange"></span>
      <span class="bubble green"></span>
      <span class="bubble blue"></span>
    </div>

    <div class="content">
      <h1 class="logo">
        Destined <span class="heart">❤</span>
      </h1>
      <p class="subtitle">Online Dating App</p>

      <router-link to="/login" class="get-started">
        Get Started →
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>

.welcome-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: radial-gradient(circle at center, #1a0033 0%, #2b004e 80%, #000 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  font-family: "Poppins", sans-serif;
  color: #fff;
}

.ring-container {
  position: absolute;
  width: 320px;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: rotate 15s linear infinite;
}


.rotating-ring {
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 42, 109, 0.5);
  box-shadow: 0 0 20px rgba(255, 42, 109, 0.3);
}


.bubble {
  position: absolute;
  border-radius: 50%;
  opacity: 0.85;
  animation: float 4s ease-in-out infinite alternate;
}

.pink {
  width: 22px;
  height: 22px;
  background: #ff2a6d;
  top: 10%;
  left: 15%;
  animation-delay: 0.5s;
}
.purple {
  width: 30px;
  height: 30px;
  background: #a94cff;
  bottom: 15%;
  right: 18%;
  animation-delay: 1s;
}
.orange {
  width: 18px;
  height: 18px;
  background: #ff8b00;
  top: 25%;
  right: 25%;
  animation-delay: 1.5s;
}
.green {
  width: 20px;
  height: 20px;
  background: #00ff9c;
  bottom: 25%;
  left: 20%;
  animation-delay: 2s;
}
.blue {
  width: 25px;
  height: 25px;
  background: #4c7dff;
  top: 50%;
  right: 10%;
  animation-delay: 2.5s;
}

.content {
  text-align: center;
  z-index: 2;
}
.logo {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 1px;
}
.heart {
  color: #ff2a6d;
}
.subtitle {
  font-size: 0.9rem;
  opacity: 0.8;
  margin-bottom: 2rem;
}


.get-started {
  display: inline-block;
  color: #ff2a6d;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: 0.3s;
}
.get-started:hover {
  color: #ff6a00;
  transform: translateX(5px);
}


@keyframes rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes float {
  0% { transform: translateY(0px); }
  100% { transform: translateY(-10px); }
}
</style>
