import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import type { Group } from 'three'
import { BeanModel, BeanScatter, CafeTable, CupModel, PastryModel, TableLamp } from './CoffeeObjects'
import type { SceneKind } from './SceneViewport'

type Props = { kind: SceneKind; compact: boolean; reduced: boolean; size?: number; milk?: number; syrup?: number; onReady: () => void }

function StageMotion({kind, reduced, compact, size = 2, milk = 0, syrup = 0}: Props) {
  const group = useRef<Group>(null)
  const elapsed = useRef(0)
  useFrame(({pointer}, delta) => {
    if (!group.current || reduced || compact) return
    elapsed.current += Math.min(delta, .05)
    const t = elapsed.current
    const hero = kind === 'hero'
    const targetY = kind === 'bean' ? t * .45 : Math.sin(t * .35) * .10 + pointer.x * .16
    if (kind === 'bean') group.current.rotation.y = targetY
    else group.current.rotation.y += (targetY - group.current.rotation.y) * .08
    if (hero) {
      const scroll = Math.min(window.scrollY / 750, 1)
      group.current.rotation.x += (pointer.y * .05 + scroll * .14 - group.current.rotation.x) * .08
      group.current.scale.setScalar(1 + scroll * .09)
    }
  })
  const content = kind === 'hero' ? <group position={[0,-.43,0]}>
      <mesh position={[0,-.17,0]} rotation={[-Math.PI/2,0,0]} scale={[1.35,1.35,1]}>
        <circleGeometry args={[1.18,64]}/><meshBasicMaterial color="#805532" transparent opacity={.12} depthWrite={false}/>
      </mesh>
      <group position={[0,-.11,0]} scale={[1,-.18,1]}>
        <mesh position={[0,.45,0]}><cylinderGeometry args={[.77,.48,.95,48]}/><meshBasicMaterial color="#b88d64" transparent opacity={.09} depthWrite={false}/></mesh>
      </group>
      <CupModel steam steamAnimated={!compact && !reduced} compact={compact}/>
      {!compact && !reduced && <>
        <Float speed={1.4} rotationIntensity={.5} floatIntensity={.7}><group position={[-1.42,.97,-.12]} rotation={[1,.5,.5]} scale={.65}><BeanModel/></group></Float>
        <Float speed={1.1} rotationIntensity={.3} floatIntensity={.6}><group position={[1.4,1.05,-.65]} rotation={[-.85,-.3,-.1]} scale={.55}><PastryModel/></group></Float>
      </>}
    </group>
    : kind === 'atmosphere' ? <group position={[0,-.4,0]}>
      <CafeTable/>
      <group position={[-.64,0,-.38]}><TableLamp/></group>
      <group position={[.52,.04,-.05]} scale={.43} rotation={[0,-.2,0]}><CupModel compact/></group>
      <group position={[.12,.13,.79]} scale={.5} rotation={[0,-.25,0]}><PastryModel/></group>
      <BeanScatter/>
    </group>
    : kind === 'cup' ? <group position={[0,-.45,0]}><CupModel compact size={size} milk={milk} syrup={syrup}/></group>
    : kind === 'pastry' ? <group rotation={[-.75,0,0]}><PastryModel/></group>
    : <group rotation={[.3,0,.25]}><BeanModel/></group>
  return <group ref={group}>{content}</group>
}

export default function Scene3D(props: Props) {
  const {kind, compact, reduced} = props
  const animated = !compact && !reduced && ['hero','bean','atmosphere'].includes(kind)
  const camera = kind === 'atmosphere' ? {position: [4,3.2,5.8] as [number,number,number], fov: 28}
    : kind === 'bean' ? {position: [1,1.2,3.1] as [number,number,number], fov: 34}
    : kind === 'pastry' ? {position: [1,2.4,4] as [number,number,number], fov: 26}
    : {position: [2,3.8,5.6] as [number,number,number], fov: kind === 'hero' ? 29 : 26}
  return <Canvas camera={camera} dpr={compact ? [1,1] : [1,1.5]} frameloop={animated ? 'always' : 'demand'} onCreated={props.onReady}
    shadows={!compact && (kind === 'hero' || kind === 'atmosphere') ? 'percentage' : false} fallback={null}>
    <ambientLight intensity={1.15} color="#fff1d9"/>
    <directionalLight position={[-3,5,4]} intensity={2.5} color="#fff3df" castShadow={!compact}
      shadow-mapSize={[1024,1024]} shadow-camera-left={-3} shadow-camera-right={3}
      shadow-camera-top={3} shadow-camera-bottom={-3} shadow-camera-far={20} shadow-radius={3} shadow-bias={-.0005}/>
    <directionalLight position={[3,2,-4]} intensity={1.5} color="#ffe0ad"/>
    <StageMotion {...props}/>
  </Canvas>
}

