import '@/App.css'
import { OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { useControls } from 'leva'

export default function App() {
	const {
		groundSize,
		fishColor,
		waterColor,
		groundColor,
		lightIntensity, groundRotation, 
		groundPosition} = useControls('objects',{
		groundSize : {
			value:5,
			min: 1,
			max: 10,
			step:1
		},
		groundColor: '#D5AB09',
		fishColor: '#be1e2d',
		waterColor: '#21409a',
		lightIntensity : {
			value:10,
			min: 1,
			max: 20,
			step:1
		},
		groundPosition : {
			x: Math.PI / 2,
			y: 0,
			z: 0,
		},
		groundRotation : {
			x: Math.PI / 2,
			y: 0,
			z: 0,
		},
	})
	const {cameraPosition, } = useControls('camera',{
		cameraPosition : {
			x:10,
			y: 1,
			z: 20,
		},
	})
		

	return (
		<>
			<Canvas camera={{
				position: [cameraPosition.x, cameraPosition.y,cameraPosition.z],
				fov: 25,
				near: 0.1,
				far: 100,	
					}}>
				<OrbitControls  />
				<directionalLight  intensity={lightIntensity}  />
				<mesh name='ground' position={[groundPosition.x,groundPosition.y, groundPosition.z]} rotation={[groundRotation.x,groundRotation.y,groundRotation.z]}>
					<boxGeometry args={[groundSize*2, groundSize*2,.1]}/>
					<meshBasicMaterial color={groundColor}/>
				</mesh>
				<mesh name='fish-roberto'>
					<boxGeometry args={[1,1,1,1]}/>
					<meshStandardMaterial color={fishColor} />
				</mesh>
			</Canvas>
		</>
	)
}
