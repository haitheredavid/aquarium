import '@/App.css'
import { OrbitControls } from '@react-three/drei'
import { type CameraProps, Canvas } from '@react-three/fiber'

export default function App() {
	const camera: CameraProps = {
		position: [0, 0, 5],
		fov: 25,
		near: 0.1,
		far: 100,
	}
	return (
		<>
			<Canvas camera={camera}>
				<OrbitControls />
				<>
					<mesh>
						<planeGeometry args={[1, 1, 1, 1]} />
						<meshStandardMaterial />
					</mesh>
				</>
			</Canvas>
		</>
	)
}
