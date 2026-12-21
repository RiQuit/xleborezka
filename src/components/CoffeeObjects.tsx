import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function coffeeTexture(milk: number, syrup: number) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 512
  const ctx = canvas.getContext('2d')!
  const base = ctx.createRadialGradient(245, 240, 40, 256, 256, 255)
  base.addColorStop(0, ['#bd783a','#d7ad76','#cf9a60'][milk]); base.addColorStop(.63, ['#b36b2b','#c79a5e','#bb854c'][milk]); base.addColorStop(.88, syrup ? '#ad692e' : '#99501d'); base.addColorStop(.96, '#d19546'); base.addColorStop(1, '#6c3414')
  ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 512)
  let seed = 41
  for (let i = 0; i < 12500; i++) {
    seed = (seed * 16807) % 2147483647
    const x = seed % 512
    seed = (seed * 16807) % 2147483647
    ctx.fillStyle = i % 2 ? 'rgba(255,218,148,.17)' : 'rgba(72,29,8,.13)'
    ctx.fillRect(x, seed % 512, 1.6, 1.6)
  }
  ctx.save(); ctx.translate(256, 256); ctx.rotate(-.16)
  for (let i = 0; i < 9; i++) {
    const y = 116 - i * 27, w = 88 - i * 5.2
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, y + 15)
      ctx.bezierCurveTo(side * w * .3, y + 6, side * w * 1.28, y - 9, side * w, y - 35)
      ctx.bezierCurveTo(side * w * .58, y - 22, side * w * .12, y - 13, 0, y + 15)
      ctx.fillStyle = i % 2 ? '#f3d9a7' : '#f8e3b9'; ctx.fill()
    }
  }
  ctx.beginPath(); ctx.moveTo(0, -155); ctx.bezierCurveTo(-30, -185, -50, -139, 0, -110)
  ctx.bezierCurveTo(48, -142, 30, -185, 0, -155); ctx.fillStyle = '#f8e3b9'; ctx.fill()
  ctx.beginPath(); ctx.moveTo(0, 155); ctx.bezierCurveTo(12, 72, -8, -27, 0, -125)
  ctx.strokeStyle = '#f7dfb0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore()
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function steamTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 128; canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const fade = ctx.createLinearGradient(0, 0, 0, 256)
  fade.addColorStop(0, 'rgba(255,244,218,0)')
  fade.addColorStop(.4, 'rgba(255,244,218,.7)')
  fade.addColorStop(1, 'rgba(255,244,218,0)')
  ctx.strokeStyle = fade
  for (const width of [22, 10, 4]) {
    ctx.lineWidth = width; ctx.filter = 'blur(5px)'
    ctx.beginPath(); ctx.moveTo(64, 256)
    ctx.bezierCurveTo(8, 177, 108, 121, 61, 58)
    ctx.bezierCurveTo(40, 30, 55, 12, 72, 0); ctx.stroke()
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function SteamShader() {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {time: {value: 0}},
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float time;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main() {
        vec2 uv = vUv;
        float center = 0.5 + 0.12*sin(uv.y*8.0-time*0.7);
        float wisp = exp(-pow(abs((uv.x-center)*11.0),2.0));
        float second = exp(-pow(abs((uv.x-center+0.22)*15.0),2.0))*0.55;
        float haze = noise(vec2(uv.x*5.0,uv.y*5.0-time*0.36));
        float fade = smoothstep(0.0,0.15,uv.y)*(1.0-smoothstep(0.48,1.0,uv.y));
        gl_FragColor = vec4(1.0,0.91,0.76,(wisp+second)*fade*(0.22+0.34*haze));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }), [])
  useFrame((_, delta) => { material.uniforms.time.value += Math.min(delta, .05) })
  useEffect(() => () => material.dispose(), [material])
  return <mesh position={[0, 1.78, -.08]} rotation={[0,.25,0]}>
    <planeGeometry args={[1.15, 1.38]}/><primitive object={material} attach="material"/>
  </mesh>
}

export function CupModel({ milk = 0, size = 2, syrup = 0, steam = false, steamAnimated = false, compact = false }: {
  milk?: number; size?: number; syrup?: number; steam?: boolean; steamAnimated?: boolean; compact?: boolean
}) {
  const texture = useMemo(() => coffeeTexture(milk, syrup), [milk, syrup])
  const vapor = useMemo(() => steam && !steamAnimated ? steamTexture() : null, [steam, steamAnimated])
  const body = useMemo(() => {
    const points = [
      [0, .04], [.38, .04], [.46, .06], [.49, .12], [.51, .19], [.58, .34],
      [.66, .55], [.73, .8], [.78, 1.02], [.79, 1.1], [.77, 1.13],
      [.735, 1.12], [.72, 1.08], [.68, .89], [.61, .65], [.52, .37], [.4, .22], [0, .22],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    const geo = new THREE.LatheGeometry(points, compact ? 48 : 128)
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i)
      const radius = Math.hypot(x, z)
      if (!compact && radius > .47 && y > .17 && y < 1.03) {
        const flute = 1 + .014 * Math.cos(Math.atan2(z, x) * 64) * Math.sin((y - .17) / .86 * Math.PI)
        pos.setXYZ(i, x * flute, y, z * flute)
      }
    }
    geo.computeVertexNormals()
    return geo
  }, [compact])
  const saucer = useMemo(() => new THREE.LatheGeometry([
    [0, -.10], [.48, -.10], [.57, -.08], [.75, -.06], [1.16, .01], [1.39, .09],
    [1.43, .13], [1.41, .16], [1.34, .16], [1.1, .10], [.72, .025], [.52, .01], [0, .01],
  ].map(([x,y]) => new THREE.Vector2(x,y)), compact ? 48 : 128), [compact])
  useEffect(() => () => texture.dispose(), [texture])
  useEffect(() => () => vapor?.dispose(), [vapor])
  useEffect(() => () => { body.dispose(); saucer.dispose() }, [body, saucer])
  const level = [.82, .96, 1.065][size]
  const radius = [.65, .70, .722][size]
  return <group>
    <mesh geometry={saucer} receiveShadow><meshStandardMaterial color="#ded0b8" roughness={.28}/></mesh>
    <mesh position={[0, .145, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.32, .012, 8, 64]}/><meshStandardMaterial color="#c0a682" roughness={.35}/>
    </mesh>
    <mesh geometry={body} castShadow receiveShadow><meshStandardMaterial color="#e7d8bd" roughness={.24}/></mesh>
    <mesh position={[.82, .64, 0]} rotation={[0, 0, -.15]} scale={[.92, 1.12, 1]} castShadow receiveShadow>
      <torusGeometry args={[.34, .105, 12, 48]}/><meshStandardMaterial color="#e9d8bd" roughness={.2}/>
    </mesh>
    <mesh position={[0, level, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius, 64]}/><meshStandardMaterial map={texture} roughness={.36}/>
    </mesh>
    <mesh position={[0, 1.112, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[.754, .022, 8, 64]}/><meshStandardMaterial color="#f4e7d0" roughness={.2}/>
    </mesh>
    {vapor && <group position={[0, 1.12, 0]}>
      {[-.25, .08, .3].map((x, i) => <mesh key={x} position={[x, .48 + i * .06, -.06]} rotation={[0, .25, 0]}>
        <planeGeometry args={[.36, .96]}/><meshBasicMaterial map={vapor} transparent opacity={.45 - i * .08} depthWrite={false} side={THREE.DoubleSide}/>
      </mesh>)}
    </group>}
    {steam && steamAnimated && <SteamShader/>}
  </group>
}

function makeBean() {
  const geo = new THREE.SphereGeometry(1, 32, 20)
  const p = geo.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
    const crease = y > 0 ? Math.exp(-Math.pow((z - .13 * Math.sin(x * 3)) / .19, 2)) * .34 * y : 0
    p.setXYZ(i, x * .43, (y - crease) * .22, z * .29)
  }
  geo.computeVertexNormals()
  return geo
}
export function BeanModel() {
  const geo = useMemo(makeBean, [])
  const seam = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
    Array.from({length: 9}, (_, i) => {
      const x = (i / 8 - .5) * .72, u = x / .43
      return new THREE.Vector3(x, Math.sqrt(1-u*u) * .22 * .66 + .003, .29 * .13 * Math.sin(u*3))
    }),
  ), 32, .012, 8, false), [])
  useEffect(() => () => { geo.dispose(); seam.dispose() }, [geo, seam])
  return <group>
    <mesh geometry={geo}><meshStandardMaterial color="#855033" roughness={.49}/></mesh>
    <mesh geometry={seam}><meshStandardMaterial color="#573322" roughness={.7}/></mesh>
  </group>
}

export function PastryModel() {
  const geo = useMemo(() => {
    const positions: number[] = [], colors: number[] = [], indices: number[] = []
    const dark = new THREE.Color('#a75520'), light = new THREE.Color('#f5b961')
    const n = 112, sides = 16
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = (t - .5) * 3.2
      const x = Math.sin(a) * .95, z = Math.cos(a) * .83 - .41
      const tx = Math.cos(a) * .95, tz = -Math.sin(a) * .83, len = Math.hypot(tx, tz)
      const ridge = .5 + .5 * Math.cos(t * Math.PI * 22)
      const radius = (.035 + .29 * Math.pow(Math.sin(Math.PI * t), .72)) * (.83 + .17 * ridge)
      for (let j = 0; j < sides; j++) {
        const angle = j / sides * Math.PI * 2, across = Math.cos(angle) * radius
        positions.push(x - tz / len * across, Math.sin(angle) * radius * .85, z + tx / len * across)
        const c = dark.clone().lerp(light, .36 + .42 * ridge + .16 * Math.max(0, Math.sin(angle)))
        colors.push(c.r, c.g, c.b)
        if (i < n) {
          const k = i * sides + j, next = i * sides + (j + 1) % sides
          indices.push(k, next, k + sides, next, next + sides, k + sides)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setIndex(indices); g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); g.computeVertexNormals()
    return g
  }, [])
  useEffect(() => () => geo.dispose(), [geo])
  return <mesh geometry={geo} castShadow><meshStandardMaterial vertexColors roughness={.47} side={THREE.DoubleSide}/></mesh>
}

export function BeanScatter() {
  const ref = useRef<THREE.InstancedMesh>(null)
  const geo = useMemo(makeBean, [])
  useEffect(() => () => geo.dispose(), [geo])
  useLayoutEffect(() => {
    if (!ref.current) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < 12; i++) {
      dummy.position.set(-1.05 + (i % 4) * .16, .055, .38 + Math.floor(i / 4) * .16)
      dummy.rotation.y = i * 2.3; dummy.scale.setScalar(.14)
      dummy.updateMatrix(); ref.current.setMatrixAt(i, dummy.matrix)
    }
    ref.current.instanceMatrix.needsUpdate = true
  }, [])
  return <instancedMesh ref={ref} args={[geo, undefined, 12]}><meshStandardMaterial color="#724226" roughness={.5}/></instancedMesh>
}

export function TableLamp() {
  const shade = useMemo(() => new THREE.LatheGeometry([
    [.05, 1.48], [.14, 1.46], [.28, 1.36], [.43, 1.13], [.49, 1.04], [.48, 1.01], [.43, 1.02],
  ].map(([x,y])=>new THREE.Vector2(x,y)), 48), [])
  useEffect(() => () => shade.dispose(), [shade])
  return <group>
    <mesh position={[0,.055,0]}><cylinderGeometry args={[.28,.34,.11,48]}/><meshStandardMaterial color="#b69250" metalness={.7} roughness={.28}/></mesh>
    <mesh position={[0,.76,0]}><cylinderGeometry args={[.035,.045,1.4,16]}/><meshStandardMaterial color="#bf9956" metalness={.7} roughness={.25}/></mesh>
    <mesh geometry={shade} castShadow><meshStandardMaterial color="#315a40" metalness={.35} roughness={.25} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,1.04,0]}><sphereGeometry args={[.12,16,12]}/><meshStandardMaterial color="#ffd18a" emissive="#ffb452" emissiveIntensity={2}/></mesh>
    <pointLight position={[0,.96,0]} color="#ffbd72" intensity={3} distance={3}/>
  </group>
}

export function CafeTable() {
  const wood = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 512
    const ctx = canvas.getContext('2d')!
    const base = ctx.createLinearGradient(0, 0, 512, 512)
    base.addColorStop(0, '#d19759'); base.addColorStop(.55, '#a46035'); base.addColorStop(1, '#774027')
    ctx.fillStyle = base; ctx.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 180; i++) {
      const y = i * 3
      ctx.beginPath(); ctx.moveTo(0, y)
      ctx.bezierCurveTo(140, y + Math.sin(i*.22)*13, 340, y - 12, 512, y + Math.cos(i*.19)*8)
      ctx.strokeStyle = i % 3 ? 'rgba(80,39,20,.14)' : 'rgba(255,210,145,.24)'
      ctx.lineWidth = i % 5 ? .7 : 1.7; ctx.stroke()
    }
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }, [])
  useEffect(() => () => wood.dispose(), [wood])
  return <group>
    <mesh position={[0,-.13,0]} receiveShadow><cylinderGeometry args={[1.48,1.43,.22,80]}/><meshStandardMaterial map={wood} roughness={.32}/></mesh>
    <mesh position={[0,-.025,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[1.46,.018,8,80]}/><meshStandardMaterial color="#c59a57" metalness={.6} roughness={.3}/></mesh>
    <mesh position={[0,-.28,0]}><cylinderGeometry args={[1.39,1.36,.1,80]}/><meshStandardMaterial color="#6d4029" roughness={.4}/></mesh>
    <mesh position={[0,-.82,0]}><cylinderGeometry args={[.13,.19,1,24]}/><meshStandardMaterial color="#344537" metalness={.55} roughness={.3}/></mesh>
    <mesh position={[0,-1.3,0]}><cylinderGeometry args={[.57,.65,.1,48]}/><meshStandardMaterial color="#384a38" metalness={.5} roughness={.3}/></mesh>
  </group>
}

