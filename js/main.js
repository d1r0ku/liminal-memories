import * as THREE from 'three';
import { BoxManager } from './box-manager.js';
import { BoxInteractions } from './interactions.js';

// ⋆˙⟡ referencias a los botones y capas principales de la casa
const themeToggleBtn = document.getElementById('theme-toggle');
const leaveHouseBtn = document.getElementById('leave-house-btn');
const interactiveHouse = document.getElementById('interactive-house');
const doorwayFade = document.getElementById('doorway-fade');
const canvas = document.getElementById('webgl-canvas');

// ༘⋆ centra el paisaje o el sótano cuando se abre en celular vertical
function centerMobileScroll() {
	if (window.innerWidth <= 768 && window.innerHeight > window.innerWidth) {
		const landscape = document.getElementById('landscape-background');
		const basement = document.getElementById('basement-interior');
		
		if (landscape) {
			landscape.scrollLeft = (landscape.scrollWidth - landscape.clientWidth) / 2;
		}
		if (basement) {
			basement.scrollLeft = (basement.scrollWidth - basement.clientWidth) * 0.58;
		}
	}
}

window.addEventListener('load', centerMobileScroll);
window.addEventListener('resize', centerMobileScroll);

// ⋆˙⟡ cambia entre modo día y modo noche al tocar el botón
if (themeToggleBtn) {
	themeToggleBtn.addEventListener('click', () => {
		const isNight = document.body.classList.toggle('theme-night');
		document.body.classList.toggle('theme-day', !isNight);
		themeToggleBtn.textContent = isNight ? 'Day' : 'Night';
	});
}

// ༘⋆ arma la escena 3d, la cámara y las luces suaves para las 4 cajitas
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 5.2);

const renderer = new THREE.WebGLRenderer({
	canvas,
	alpha: true,
	antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const ambientLight = new THREE.AmbientLight('#fff6e8', 1.35);
scene.add(ambientLight);

const frontLight = new THREE.DirectionalLight('#ffffff', 1.45);
frontLight.position.set(2, 4, 5);
scene.add(frontLight);

const rimLight = new THREE.DirectionalLight('#a8d8ff', 0.65);
rimLight.position.set(-3, -2, 3);
scene.add(rimLight);

const boxManager = new BoxManager(scene);
const boxInteractions = new BoxInteractions(camera, canvas, boxManager);

// ⋆˙⟡ si vuelves desde un nivel (?inside=1), te deja directo dentro de la casa
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('inside') === '1') {
	document.body.classList.remove('view-outside');
	document.body.classList.add('view-inside');
	if (leaveHouseBtn) leaveHouseBtn.classList.remove('hidden');
	boxManager.setVisible(true);
	centerMobileScroll();
	window.history.replaceState({}, document.title, window.location.pathname);
}

// ༘⋆ camina paso a paso por el sendero y entra al sótano al tocar la casa
if (interactiveHouse) {
	interactiveHouse.addEventListener('click', () => {
		if (document.body.classList.contains('view-inside')) return;
		
		const landscape = document.getElementById('landscape-background');
		const uiHeader = document.querySelector('#ui-container .header');
		
		if (uiHeader) {
			uiHeader.style.transition = 'opacity 0.6s ease';
			uiHeader.style.opacity = '0';
		}
		
		if (landscape) {
			landscape.style.transformOrigin = '50% 42%';
			landscape.animate(
				[
					{ transform: 'scale(1) translate(0%, 0%)', offset: 0 },
					{ transform: 'scale(1.32) translate(-2.6%, 2.0%)', offset: 0.18 },
					{ transform: 'scale(1.75) translate(2.0%, 4.4%)', offset: 0.38 },
					{ transform: 'scale(2.35) translate(-1.5%, 7.2%)', offset: 0.58 },
					{ transform: 'scale(3.15) translate(1.0%, 10.0%)', offset: 0.78 },
					{ transform: 'scale(4.2) translate(0%, 12.5%)', offset: 1 }
				],
				{
					duration: 2550,
					easing: 'ease-in-out',
					fill: 'forwards'
				}
			);
		}
		
		setTimeout(() => {
			if (doorwayFade) doorwayFade.classList.add('active');
		}, 1950);
		
		setTimeout(() => {
			document.body.classList.remove('view-outside');
			document.body.classList.add('view-inside');
			if (leaveHouseBtn) leaveHouseBtn.classList.remove('hidden');
			
			boxManager.setVisible(true);
			centerMobileScroll();
			
			if (landscape) {
				landscape.getAnimations().forEach((anim) => anim.cancel());
				landscape.style.transform = 'scale(1) translate(0%, 0%)';
			}
			if (uiHeader) {
				uiHeader.style.opacity = '1';
			}
			
			setTimeout(() => {
				if (doorwayFade) doorwayFade.classList.remove('active');
			}, 160);
		}, 2550);
	});
}

// ⋆˙⟡ sale de la casa hacia el paisaje exterior y oculta las cajas
if (leaveHouseBtn) {
	leaveHouseBtn.addEventListener('click', () => {
		doorwayFade.classList.add('active');
		setTimeout(() => {
			document.body.classList.remove('view-inside');
			document.body.classList.add('view-outside');
			leaveHouseBtn.classList.add('hidden');
			
			boxManager.setVisible(false);
			boxInteractions.reset();
			camera.position.set(0, 0, 5.2);
			centerMobileScroll();
			
			setTimeout(() => {
				doorwayFade.classList.remove('active');
			}, 120);
		}, 480);
	});
}

// ༘⋆ ajusta la cámara y el lienzo 3d cuando cambia el tamaño de la pantalla
window.addEventListener('resize', () => {
	camera.aspect = window.innerWidth / window.innerHeight;
	camera.updateProjectionMatrix();
	renderer.setSize(window.innerWidth, window.innerHeight);
	
	if (window.innerWidth <= 768) {
		camera.position.z = 7.4;
	} else {
		camera.position.z = 5.2;
	}
});

if (window.innerWidth <= 768) {
	camera.position.z = 7.4;
}

// ⋆˙⟡ bucle continuo que actualiza la flotación de las cajas y dibuja la escena
const clock = new THREE.Clock();
function animate() {
	requestAnimationFrame(animate);
	const elapsed = clock.getElapsedTime();
	boxManager.update(elapsed, boxInteractions.pointer);
	renderer.render(scene, camera);
}
animate();