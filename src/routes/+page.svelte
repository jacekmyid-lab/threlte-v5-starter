<script>
  import { Canvas } from '@threlte/core';
  import { World } from '@threlte/rapier';
  import Scene from '$lib/Scene.svelte';
  import { camPosition } from '../stores/camPosition';

  function animateCam() {
    $camPosition = { x: 0, y: -8, z: 0 };
  }
</script>

<div class="canvas-wrapper">
  <button on:click={animateCam}>Animate Camera Position</button>
  
  <Canvas>
    <World>
      <Scene />
    </World>
  </Canvas>
</div>

<style>
  .canvas-wrapper {
    position: fixed;
    width: 100%;
    height: 100%;
    background: royalblue;
  }

  button {
    margin: 10px;
  }
</style>