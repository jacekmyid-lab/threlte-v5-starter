<script>
  import { T, useFrame, useThrelte } from '@threlte/core';
  import { Environment, GLTF } from '@threlte/extras';
  import { camPosition } from '../stores/camPosition';

  const { renderer } = useThrelte()
  
  let controls

  useFrame(() => {
    if (!controls) return
    controls.update()
  })
</script>

<T.PerspectiveCamera let:ref={cameraRef} makeDefault position.x={$camPosition.x} position.y={$camPosition.y} position.z={$camPosition.z} fov={25}>
	<T.OrbitControls bind:ref={controls} args={[cameraRef, renderer?.domElement]} enableZoom enableDamping dampingFactor={0.075} />
</T.PerspectiveCamera>

<T.DirectionalLight />
<T.AmbientLight />

<T.Mesh>
  <T.IcosahedronGeometry />
  <T.MeshStandardMaterial color={'coral'} />
</T.Mesh>
