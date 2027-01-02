<template>
  <div id="ring" aria-hidden="true"><i /><b /><u /></div>
</template>

<style scoped>
#ring {
  position: fixed;
  z-index: 20;
  left: 0;
  top: 0;
  width: 76px;
  height: 76px;
  margin: -38px;
  pointer-events: none;
  opacity: 0;
  mix-blend-mode: difference;
  color: #fff;
  will-change: transform;
}
i,
b,
u {
  position: absolute;
  inset: 0;
  margin: auto;
}
i {
  border: 1.5px solid;
  border-radius: 50%;
}
b {
  width: 20px;
  height: 20px;
  background:
    linear-gradient(currentColor, currentColor) center / 20px 1.5px no-repeat,
    linear-gradient(currentColor, currentColor) center / 1.5px 20px no-repeat;
}
u {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}
@media not (pointer: fine) {
  #ring {
    display: none;
  }
}
</style>
