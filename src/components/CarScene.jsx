import { Suspense, useCallback, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  useGLTF,
} from '@react-three/drei'
import * as THREE from 'three'

// Modelo: "Mclaren P1 | www.vecarz.com" por vecarz (Sketchfab), licença CC BY 4.0.
// O crédito aparece no rodapé (Footer.jsx). Versão web em public/models: sem o interior
// (os vidros ficam escuros, como insulfilm), texturas WebP de 512px e meshopt: 947 KB.
// O nome leva versão porque o arquivo fica em cache permanente (vercel.json):
// ao trocar o modelo, gere carro-v3.glb e atualize aqui e no preload do index.html.
export const MODEL_URL = '/models/carro-v2.glb'

// Teto de LED em colmeia, como o da oficina da Carraro (dois grupos de hexágonos).
const HEX_R = 0.62
const HEX_W = Math.sqrt(3) * HEX_R
const hexCells = [
  // grupo da esquerda
  [-2.6, -0.4], [-2.6 + HEX_W, -0.4], [-2.6 + HEX_W / 2, -0.4 + HEX_R * 1.5], [-2.6 - HEX_W / 2, -0.4 + HEX_R * 1.5],
  // grupo da direita
  [1.4, 0.2], [1.4 + HEX_W, 0.2], [1.4 + HEX_W / 2, 0.2 - HEX_R * 1.5], [1.4 + HEX_W * 1.5, 0.2 - HEX_R * 1.5],
]

function HexRing({ position, delay, intro, reduce }) {
  const mat = useRef()
  useFrame(() => {
    if (!mat.current) return
    // Acende uma a uma na entrada, com uma piscada curta como lâmpada de LED ligando.
    const t = reduce ? 10 : intro.current - delay
    let k = 0
    if (t > 0) k = t < 0.12 ? 1 : t < 0.2 ? 0.25 : 1
    mat.current.color.setScalar(4.2 * k)
  })
  return (
    <group position={position} rotation={[Math.PI / 2, 0, Math.PI / 6]}>
      <mesh>
        <torusGeometry args={[HEX_R, 0.025, 4, 6]} />
        <meshBasicMaterial ref={mat} toneMapped={false} color="black" />
      </mesh>
    </group>
  )
}

function HexCeiling({ y, intro, reduce, wide }) {
  return (
    // Inclinado na direção da câmera para ler como o teto visto de baixo, como na foto da oficina.
    // No desktop fica à direita (sobre o carro); no celular, menor e centralizado.
    <group
      position={wide ? [1.3, y, -2.6] : [0.1, y - 0.85, -2.6]}
      rotation={[0.62, 0, 0]}
      scale={wide ? 0.72 : 0.55}
    >
      {hexCells.map(([x, z], i) => (
        <HexRing key={i} position={[x, 0, z]} delay={0.35 + i * 0.11} intro={intro} reduce={reduce} />
      ))}
    </group>
  )
}

function Car({ reduce, scroll, pointer }) {
  const { scene } = useGLTF(MODEL_URL, true, true)
  const turn = useRef()
  // Idade do carro na cena: ele entra quando o arquivo termina de chegar, com o palco já aceso.
  const age = useRef(0)

  // Centraliza no chão e ajusta o tamanho, qualquer que seja a escala do arquivo.
  const model = useMemo(() => {
    const root = scene.clone(true)
    root.updateMatrixWorld(true)
    // Medida precisa (vértice a vértice): a caixa rápida deste arquivo vem deslocada.
    const box = new THREE.Box3().setFromObject(root, true)
    const size = box.getSize(new THREE.Vector3())
    const s = 4.4 / Math.max(size.x, size.z)
    root.scale.setScalar(s)
    root.updateMatrixWorld(true)
    const box2 = new THREE.Box3().setFromObject(root, true)
    const c = box2.getCenter(new THREE.Vector3())
    root.position.set(-c.x, -box2.min.y, -c.z)
    root.traverse((o) => {
      if (!o.isMesh || !o.material) return
      const m = o.material
      if ('envMapIntensity' in m) m.envMapIntensity = 1.6
      // Pintura laranja (como o Camaro da oficina) com verniz alto, de carro vitrificado.
      if (m.name === 'Carpaint') {
        m.color = new THREE.Color('#ff5f0f')
        m.metalness = 0.5
        m.roughness = 0.24
        if ('clearcoat' in m) {
          m.clearcoat = 1
          m.clearcoatRoughness = 0.03
        }
        m.envMapIntensity = 2.2
      }
      if (m.name === 'Carpaint_Black' && 'clearcoat' in m) {
        m.clearcoat = 1
        m.clearcoatRoughness = 0.05
      }
      // Vidros escuros e espelhados, como insulfilm: escondem que o modelo web não tem interior.
      if (m.name === 'Windows_alpha' || m.name === 'Clear_Glass' || m.name === 'Windows') {
        m.color = new THREE.Color('#05070a')
        m.map = null
        // Só os vidros que já eram translúcidos continuam transparentes (evita erro de ordem).
        if (m.name !== 'Windows') {
          m.transparent = true
          m.opacity = 0.94
        }
        m.metalness = 0.3
        m.roughness = 0.04
        m.envMapIntensity = 2.6
        m.needsUpdate = true
      }
    })
    return root
  }, [scene])

  useFrame((_, dt) => {
    if (!turn.current) return
    const spin = reduce ? 0 : dt * 0.12
    // Gira devagar; a rolagem acrescenta meia volta e o mouse inclina um pouco.
    turn.current.userData.base = (turn.current.userData.base ?? -0.55) + spin
    const target = turn.current.userData.base + scroll.current * Math.PI * 0.5 + pointer.current.x * 0.25
    turn.current.rotation.y = THREE.MathUtils.damp(turn.current.rotation.y, target, 4, dt)
    // Entrada: assim que o arquivo chega, o carro sobe do piso e cresce um pouco (0,9s).
    age.current += Math.min(dt, 0.05)
    const k = reduce ? 1 : THREE.MathUtils.clamp(age.current / 0.9, 0, 1)
    const e = 1 - (1 - k) ** 3
    turn.current.position.y = -0.45 * (1 - e)
    turn.current.scale.setScalar(0.94 + 0.06 * e)
    turn.current.visible = reduce || age.current > 0.02
  })

  return (
    <group ref={turn}>
      <primitive object={model} />
    </group>
  )
}

// Feixe de luz que atravessa a pintura a cada poucos segundos (o "brilho da película").
function LightSweep({ reduce }) {
  const light = useRef()
  useFrame(({ clock }) => {
    if (!light.current) return
    const t = reduce ? 0.5 : (clock.elapsedTime % 7) / 7
    light.current.position.set(THREE.MathUtils.lerp(-7, 7, t), 3.2, 3)
    light.current.intensity = reduce ? 0 : Math.sin(t * Math.PI) * 60
  })
  return <spotLight ref={light} angle={0.35} penumbra={1} distance={14} color="#dff4ff" />
}

// Tamanho aparente do carro no pior caso: de perfil, quando o comprimento inteiro aparece
// (o carro gira, então o enquadramento precisa caber nessa posição). Unidades da cena.
const CAR_W = 4.5
const CAR_H = 1.4

function CameraRig({ scroll, pointer, intro, reduce, wide }) {
  const { camera, size } = useThree()
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const k = reduce ? 1 : THREE.MathUtils.clamp(intro.current / 2.2, 0, 1)
    const e = 1 - (1 - k) ** 3
    const s = scroll.current
    // Distância calculada pelo formato real do palco, para o carro ocupar sempre a mesma
    // fatia da tela: até ~50% da largura no desktop (à direita do texto) e ~88% no celular e
    // tablet, sem passar de ~50% da altura.
    const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    const aspect = size.width / Math.max(1, size.height)
    const dW = CAR_W / ((wide ? 0.5 : 0.82) * 2 * t * aspect)
    const dH = CAR_H / ((wide ? 0.34 : 0.5) * 2 * t)
    const base = Math.max(dW, dH, 4.2)
    // No desktop o carro fica deslocado para a direita, a 20% da largura visível do centro.
    const offsetX = wide ? -0.2 * (2 * base * t * aspect) : 0
    const x = offsetX + pointer.current.x * 0.35 + s * 0.35
    const y = (wide ? 1.5 : 1.15) + pointer.current.y * 0.15 + s * 0.6 - (1 - e) * 0.4
    const z = base + (1 - e) * 1.6 - s * 0.9
    camera.position.x = THREE.MathUtils.damp(camera.position.x, x, 3, dt)
    camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 3, dt)
    camera.position.z = THREE.MathUtils.damp(camera.position.z, z, 3, dt)
    look.set(offsetX, 0.75, 0)
    camera.lookAt(look)
  })
  return null
}

// Relógio da entrada: começa quando a cena aparece. As luzes do teto acendem enquanto o
// carro ainda está chegando, então o palco nunca fica vazio esperando o download.
function Clock({ intro, reduce }) {
  useFrame((_, dt) => {
    intro.current = reduce ? 10 : intro.current + Math.min(dt, 0.05)
  })
  return null
}

export default function CarScene({ reduce, active, scroll, wide, onReady }) {
  const pointer = useRef({ x: 0, y: 0 })
  const intro = useRef(0)
  const handleReady = useCallback(() => onReady?.(), [onReady])

  useEffect(() => {
    if (reduce) return undefined
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [wide ? -1.75 : 0, 1.5, 10.2], fov: wide ? 32 : 38, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.05
        // Transparente: no celular a cena fica sem fundo e sem piso, sem emenda com a página.
        gl.setClearColor(0x000000, 0)
      }}
      aria-hidden
    >
      {wide && <color attach="background" args={['#08090b']} />}
      {wide && <fog attach="fog" args={['#08090b', 12, 26]} />}
      <Clock intro={intro} reduce={reduce} />
      <CameraRig scroll={scroll} pointer={pointer} intro={intro} reduce={reduce} wide={wide} />

      <ambientLight intensity={0.35} />
      {/* Luz principal de cima (como o teto da oficina) e um contorno azul da marca atrás. */}
      <directionalLight position={[2, 6, 3]} intensity={2.2} />
      <directionalLight position={[-4, 4.5, -5]} intensity={1.1} color="#4dbcf3" />
      <LightSweep reduce={reduce} />

      <Suspense fallback={null}>
        <Car reduce={reduce} scroll={scroll} pointer={pointer} />
        <Ready onReady={handleReady} />
      </Suspense>

      <HexCeiling y={2.75} intro={intro} reduce={reduce} wide={wide} />

      {wide ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]}>
          <planeGeometry args={[200, 200]} />
          <MeshReflectorMaterial
            resolution={512}
            mixBlur={1}
            mixStrength={18}
            blur={[300, 100]}
            roughness={0.85}
            depthScale={1}
            minDepthThreshold={0.6}
            maxDepthThreshold={1.2}
            color="#0b0c0f"
            metalness={0.6}
          />
        </mesh>
      ) : null}
      {/* Sombra de contato atualizada a cada quadro, porque o carro gira. */}
      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={wide ? 0.75 : 0.85}
        scale={10}
        blur={2.4}
        far={2}
        resolution={256}
      />

      {/* Reflexos da pintura: o mesmo teto de hexágonos, mais faixas laterais de estúdio. */}
      <Environment resolution={256} frames={1}>
        <group rotation={[0, 0, 0]}>
          {hexCells.map(([x, z], i) => (
            <mesh key={i} position={[x * 1.2, 5, z * 1.2]} rotation={[Math.PI / 2, 0, Math.PI / 6]}>
              <torusGeometry args={[HEX_R * 1.2, 0.06, 4, 6]} />
              <meshBasicMaterial color={[6, 6, 6]} toneMapped={false} />
            </mesh>
          ))}
        </group>
        <Lightformer form="rect" intensity={2.2} color="#8fd3f7" position={[-7, 2, 0]} rotation-y={Math.PI / 2} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[7, 2, 0]} rotation-y={-Math.PI / 2} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={1} color="#ffffff" position={[0, 2, -8]} scale={[10, 2, 1]} />
      </Environment>
    </Canvas>
  )
}

function Ready({ onReady }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return null
}

useGLTF.preload(MODEL_URL, true, true)
