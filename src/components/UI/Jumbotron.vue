<script setup lang="ts">
defineOptions({
  name: 'Jumbotron'
})
</script>

<template>
  <div class="jumbotron">
    <div class="jumbotron-title">
      <div class="logo">
        <img
          class="logo"
          src="@/assets/images/vector-logo-512h.png"
          alt="logo"
        >
      </div>
      <div class="slogan">
      <span>
        Moscow clothing brand that doesn't limit itself to the framework of any concepts
      </span>
      </div>
    </div>

    <div class="jumbotron-image"></div>

  </div>
</template>

<style scoped lang="scss">
.jumbotron {
  width: 100vw;
  //margin-left: calc(50% - 50vw);
  //margin-right: calc(50% - 50vw);
  padding: 0;
  box-sizing: border-box;
}

.jumbotron-title {
  display: flex;
  flex-direction: column;  // Stack logo over slogan
  align-items: center;     // Center horizontally
  text-align: center;      // Center text inside
  justify-content: center; // Optional for vertical centering
  padding: 2rem 1rem;


  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;  // Stack logo over slogan
    align-items: center;     // Center horizontally
    text-align: center;      // Center text inside
    justify-content: center; // Optional for vertical centering
    padding: 5rem 8rem;
    margin-bottom: 80px;
  }
}

.logo {
  width: 300px;
  height: auto;
  margin-bottom: 1rem; // spacing between logo and slogan

  @media (max-width: 768px) {
    width: 200px;
    height: auto;
    margin-bottom: 1rem; // spacing between logo and slogan
  }
}

.slogan span {
  font-size: 1.2rem;
  font-weight: lighter;
  opacity: 0.5;
  max-width: 500px;
  display: block;


  @media (max-width: 768px) {
    font-size: small;
    font-weight: lighter;
    opacity: 0.5;
    max-width: 500px;
    display: block;
  }
}



.jumbotron-image {
  width: 100vw;
  height: 512px;
  background-image: url('@/assets/images/jumbotron-image.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100vw;
    height: 300px;
    background-image: url('@/assets/images/jumbotron-image.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    overflow: hidden;
    transform: scale(2);
  }
}



</style>
