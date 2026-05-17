import React, { useEffect } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { OrbitControls, useGLTF, useTexture } from '@react-three/drei'

const Dog = () => {
   
    const model = useGLTF("/models/dog.drc.glb")

    useThree(({camera, Scene, gl})=>{
        console.log(camera.position);
        camera.position.z = 0.55;
    })

    const textures = useTexture({
      normalMap: "/dog_normals.jpg"
    })

   model.scene.traverse((child)=>{
      if(child.name.includes("DOG")){
         child.material = new THREE.MeshStandardMaterial({
            normalMap: textures.normalMap
          })
      }
   })

  return (
    <>
      <primitive object={model.scene} position={[0.25,-0.55,0]} rotation={[0,Math.PI/3.9,0]}/>
       <directionalLight color={0xFFFFFF} intensity={10} position={[0,5,5]}/>
       <OrbitControls/>
    </>
  )
}

export default Dog


        // <mesh> 
        //    <meshBasicMaterial color={0x00FF00}/>
        //    <boxGeometry args={[1, 1, 1]}/>
        // </mesh>
