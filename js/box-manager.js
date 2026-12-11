import * as THREE from 'three';
import { LEVELS_DATA } from './levels-data.js';

// ⋆˙⟡ dibuja la textura de cartón con rayitas y cinta adhesiva
function createCardboardTexture() {
	const canvas = document.createElement('canvas');
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext('2d');
	
	ctx.fillStyle = '#c49a6c';
	ctx.fillRect(0, 0, 256, 256);
	
	ctx.fillStyle = 'rgba(138, 98, 56, 0.16)';
	for (let y = 0; y < 256; y += 6) {
		ctx.fillRect(0, y, 256, 2);
	}
	
	for (let i = 0; i < 1800; i++) {
		const x = Math.random() * 256;
		const y = Math.random() * 256;
		ctx.fillStyle = Math.random() > 0.5 ? 'rgba(92, 62, 32, 0.18)' : 'rgba(245, 222, 192, 0.18)';
		ctx.fillRect(x, y, 2, 2);
	}
	
	ctx.fillStyle = 'rgba(176, 134, 88, 0.45)';
	ctx.fillRect(0, 114, 256, 28);
	
	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}

// ༘⋆ pinta los azulejos de la pared izquierda con la carita :)
function createSmileyWallTexture() {
	const canvas = document.createElement('canvas');
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext('2d');
	
	ctx.fillStyle = '#b9b4a8';
	ctx.fillRect(0, 0, 256, 256);
	
	ctx.strokeStyle = 'rgba(90, 86, 78, 0.25)';
	ctx.lineWidth = 1;
	for (let i = 0; i <= 256; i += 16) {
		ctx.beginPath();
		ctx.moveTo(i, 0);
		ctx.lineTo(i, 256);
		ctx.stroke();
		ctx.beginPath();
		ctx.moveTo(0, i);
		ctx.lineTo(256, i);
		ctx.stroke();
	}
	
	ctx.strokeStyle = '#181818';
	ctx.lineWidth = 11;
	ctx.lineCap = 'round';
	ctx.beginPath();
	ctx.arc(128, 128, 66, 0, Math.PI * 2);
	ctx.stroke();
	
	ctx.lineWidth = 10;
	ctx.beginPath();
	ctx.moveTo(110, 102);
	ctx.lineTo(110, 124);
	ctx.moveTo(146, 102);
	ctx.lineTo(146, 124);
	ctx.stroke();
	
	ctx.beginPath();
	ctx.arc(128, 132, 36, 0.2 * Math.PI, 0.8 * Math.PI);
	ctx.stroke();
	
	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

// ⋆˙⟡ crea la pared del fondo de los poolrooms con sus dos ventanas oscuras
function createPoolBackWallTexture() {
	const canvas = document.createElement('canvas');
	canvas.width = 512;
	canvas.height = 256;
	const ctx = canvas.getContext('2d');
	
	ctx.fillStyle = '#9c9273';
	ctx.fillRect(0, 0, 512, 165);
	
	ctx.fillStyle = '#24231d';
	ctx.fillRect(0, 160, 512, 10);
	
	ctx.fillStyle = '#334d49';
	ctx.fillRect(0, 170, 512, 86);
	
	const drawWindow = (wx, wy, ww, wh) => {
		ctx.fillStyle = '#1b2226';
		ctx.fillRect(wx, wy, ww, wh);
		ctx.fillStyle = '#5e737d';
		ctx.fillRect(wx + 6, wy + 8, ww * 0.36, wh * 0.22);
		ctx.fillStyle = '#8fa6b0';
		ctx.fillRect(wx + ww * 0.54, wy + wh * 0.45, ww * 0.34, wh * 0.25);
		
		ctx.strokeStyle = '#2e241b';
		ctx.lineWidth = 5;
		ctx.strokeRect(wx, wy, ww, wh);
		ctx.beginPath();
		ctx.moveTo(wx + ww / 2, wy);
		ctx.lineTo(wx + ww / 2, wy + wh);
		for (let r = 1; r < 4; r++) {
			ctx.moveTo(wx, wy + (wh / 4) * r);
			ctx.lineTo(wx + ww, wy + (wh / 4) * r);
		}
		ctx.stroke();
	};
	
	drawWindow(135, 16, 78, 128);
	drawWindow(325, 12, 88, 134);
	
	const tex = new THREE.CanvasTexture(canvas);
	tex.colorSpace = THREE.SRGBColorSpace;
	return tex;
}

// ༘⋆ arma el mundito 3d en miniatura que va adentro de cada caja
function buildDioramaInterior(level, w, h, d) {
	const diorama = new THREE.Group();
	
	if (level.id === 'poolrooms') {
		const backWall = new THREE.Mesh(
			new THREE.PlaneGeometry(w - 0.03, h - 0.03),
			new THREE.MeshStandardMaterial({ map: createPoolBackWallTexture(), roughness: 0.75 })
		);
		backWall.position.z = -d / 2 + 0.02;
		diorama.add(backWall);
		
		const leftWall = new THREE.Mesh(
			new THREE.PlaneGeometry(d - 0.03, h - 0.03),
			new THREE.MeshStandardMaterial({ map: createSmileyWallTexture(), roughness: 0.8 })
		);
		leftWall.rotation.y = Math.PI / 2;
		leftWall.position.x = -w / 2 + 0.02;
		diorama.add(leftWall);
		
		const rightWall = new THREE.Mesh(
			new THREE.PlaneGeometry(d - 0.03, h - 0.03),
			new THREE.MeshStandardMaterial({ color: '#8f8b7e', roughness: 0.8 })
		);
		rightWall.rotation.y = -Math.PI / 2;
		rightWall.position.x = w / 2 - 0.02;
		diorama.add(rightWall);
		
		const water = new THREE.Mesh(
			new THREE.PlaneGeometry(w - 0.03, d - 0.03),
			new THREE.MeshStandardMaterial({
				color: '#4e736d',
				roughness: 0.22,
				metalness: 0.1
			})
		);
		water.rotation.x = -Math.PI / 2;
		water.position.y = -h / 2 + 0.08;
		diorama.add(water);
		
		const deckBrown = new THREE.Mesh(
			new THREE.BoxGeometry(w * 0.96, 0.11, d * 0.34),
			new THREE.MeshStandardMaterial({ color: '#695335', roughness: 0.85 })
		);
		deckBrown.position.set(0, -h / 2 + 0.065, d * 0.29);
		diorama.add(deckBrown);
		
		const whiteTrim = new THREE.Mesh(
			new THREE.BoxGeometry(w * 0.96, 0.115, 0.055),
			new THREE.MeshStandardMaterial({ color: '#dcdad3', roughness: 0.5 })
		);
		whiteTrim.position.set(0, -h / 2 + 0.068, d * 0.12);
		diorama.add(whiteTrim);
		
		const pillarMat = new THREE.MeshStandardMaterial({ color: '#dcd9cf', roughness: 0.55 });
		[-0.12, 0.24].forEach((px) => {
			const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.055), pillarMat);
			pillar.position.set(px, -h / 2 + 0.19, -d * 0.36);
			diorama.add(pillar);
			
			const cap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.08), pillarMat);
			cap.position.set(px, -h / 2 + 0.33, -d * 0.36);
			diorama.add(cap);
		});
		
		const chromeMat = new THREE.MeshStandardMaterial({
			color: '#e6eaed',
			metalness: 0.85,
			roughness: 0.18
		});
		
		const createRail = (rx, rz) => {
			const curve = new THREE.CatmullRomCurve3([
				new THREE.Vector3(rx, -h / 2 + 0.12, rz + 0.06),
				new THREE.Vector3(rx, -h / 2 + 0.23, rz + 0.05),
				new THREE.Vector3(rx - 0.04, -h / 2 + 0.19, rz - 0.12),
				new THREE.Vector3(rx - 0.05, -h / 2 + 0.08, rz - 0.14)
			]);
			const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.011, 8, false), chromeMat);
			diorama.add(tube);
		};
		
		createRail(-0.24, 0.06);
		createRail(0.08, 0.08);
	} else {
		const backWall = new THREE.Mesh(
			new THREE.PlaneGeometry(w - 0.03, h - 0.03),
			new THREE.MeshStandardMaterial({ color: level.palette.sky, roughness: 0.7 })
		);
		backWall.position.z = -d / 2 + 0.02;
		diorama.add(backWall);
		
		const sideMat = new THREE.MeshStandardMaterial({
			color: level.palette.wall,
			roughness: 0.75,
			side: THREE.DoubleSide
		});
		const leftInner = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.03, h - 0.03), sideMat);
		leftInner.rotation.y = Math.PI / 2;
		leftInner.position.x = -w / 2 + 0.02;
		diorama.add(leftInner);
		
		const rightInner = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.03, h - 0.03), sideMat);
		rightInner.rotation.y = -Math.PI / 2;
		rightInner.position.x = w / 2 - 0.02;
		diorama.add(rightInner);
		
		const floor = new THREE.Mesh(
			new THREE.PlaneGeometry(w - 0.03, d - 0.03),
			new THREE.MeshStandardMaterial({ color: level.palette.floor, roughness: 0.75 })
		);
		floor.rotation.x = -Math.PI / 2;
		floor.position.y = -h / 2 + 0.025;
		diorama.add(floor);
		
		if (level.id === 'playrooms') {
			['#fff3a1', '#9be7ff', '#ff9ec7'].forEach((col, idx) => {
				const cube = new THREE.Mesh(
					new THREE.BoxGeometry(0.14, 0.14, 0.14),
					new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 })
				);
				cube.position.set(-0.22 + idx * 0.2, -h / 2 + 0.095 + (idx === 1 ? 0.11 : 0), -0.05);
				cube.rotation.y = idx * 0.4;
				diorama.add(cube);
			});
		} else if (level.id === 'frutiger-aero') {
			const hill = new THREE.Mesh(
				new THREE.CylinderGeometry(0.24, 0.3, 0.1, 18),
				new THREE.MeshStandardMaterial({ color: '#59d96b', roughness: 0.5 })
			);
			hill.position.set(-0.1, -h / 2 + 0.07, -0.04);
			diorama.add(hill);
			
			const glassOrb = new THREE.Mesh(
				new THREE.SphereGeometry(0.11, 18, 18),
				new THREE.MeshStandardMaterial({
					color: '#aef2ff',
					roughness: 0.1,
					transparent: true,
					opacity: 0.85
				})
			);
			glassOrb.position.set(0.18, -0.03, 0.04);
			diorama.add(glassOrb);
		} else if (level.id === 'library') {
			const shelf = new THREE.Mesh(
				new THREE.BoxGeometry(0.28, h * 0.78, 0.16),
				new THREE.MeshStandardMaterial({ color: '#5c4132', roughness: 0.85 })
			);
			shelf.position.set(-0.22, -0.02, -0.15);
			diorama.add(shelf);
			
			const crtBody = new THREE.Mesh(
				new THREE.BoxGeometry(0.22, 0.18, 0.18),
				new THREE.MeshStandardMaterial({ color: '#cfc9bc', roughness: 0.6 })
			);
			crtBody.position.set(0.16, -h / 2 + 0.11, 0.04);
			crtBody.rotation.y = -0.35;
			diorama.add(crtBody);
		}
	}
	
	const innerLight = new THREE.PointLight('#fff9e6', 1.25, 2.8);
	innerLight.position.set(0, 0.16, 0.25);
	diorama.add(innerLight);
	
	return diorama;
}

// ⋆˙⟡ controla las 4 cajitas flotantes en la escena
export class BoxManager {
	// ༘⋆ prepara el grupo de cajas y las crea al iniciar
	constructor(scene) {
		this.scene = scene;
		this.group = new THREE.Group();
		this.group.visible = false;
		this.scene.add(this.group);
		
		this.boxes = [];
		this.enteringBox = null;
		this.cardboardTex = createCardboardTexture();
		this._initBoxes();
	}
	
	// ⋆˙⟡ construye cada caja de cartón con sus solapas, su diorama y su hitbox
	_initBoxes() {
		const cardboardMat = new THREE.MeshStandardMaterial({
			map: this.cardboardTex,
			roughness: 0.88,
			metalness: 0.02,
			side: THREE.DoubleSide
		});
		
		const w = 0.96;
		const h = 0.56;
		const d = 0.52;
		const thick = 0.02;
		
		const layout = [
			{ x: -0.78, y: 0.48, z: 0.15, rotY: 0.14 },
			{ x: 0.78,  y: 0.48, z: 0.15, rotY: -0.14 },
			{ x: -0.78, y: -0.48, z: 0.15, rotY: 0.14 },
			{ x: 0.78,  y: -0.48, z: 0.15, rotY: -0.14 }
		];
		
		LEVELS_DATA.forEach((level, index) => {
			const boxRoot = new THREE.Group();
			const pos = layout[index];
			boxRoot.position.set(pos.x, pos.y, pos.z);
			boxRoot.rotation.set(0.05, pos.rotY, 0);
			
			const back = new THREE.Mesh(new THREE.BoxGeometry(w, h, thick), cardboardMat);
			back.position.z = -d / 2;
			boxRoot.add(back);
			
			const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, thick, d), cardboardMat);
			bottom.position.y = -h / 2;
			boxRoot.add(bottom);
			
			const top = new THREE.Mesh(new THREE.BoxGeometry(w, thick, d), cardboardMat);
			top.position.y = h / 2;
			boxRoot.add(top);
			
			const left = new THREE.Mesh(new THREE.BoxGeometry(thick, h, d), cardboardMat);
			left.position.x = -w / 2;
			boxRoot.add(left);
			
			const right = new THREE.Mesh(new THREE.BoxGeometry(thick, h, d), cardboardMat);
			right.position.x = w / 2;
			boxRoot.add(right);
			
			const flapW = 0.13;
			const topFlap = new THREE.Mesh(new THREE.BoxGeometry(w, thick * 0.8, flapW), cardboardMat);
			topFlap.position.set(0, h / 2 + 0.035, d / 2 + 0.045);
			topFlap.rotation.x = -0.58;
			boxRoot.add(topFlap);
			
			const botFlap = new THREE.Mesh(new THREE.BoxGeometry(w, thick * 0.8, flapW), cardboardMat);
			botFlap.position.set(0, -h / 2 - 0.035, d / 2 + 0.045);
			botFlap.rotation.x = 0.58;
			boxRoot.add(botFlap);
			
			const leftFlap = new THREE.Mesh(new THREE.BoxGeometry(flapW, h, thick * 0.8), cardboardMat);
			leftFlap.position.set(-w / 2 - 0.045, 0, d / 2 + 0.045);
			leftFlap.rotation.y = -0.55;
			boxRoot.add(leftFlap);
			
			const rightFlap = new THREE.Mesh(new THREE.BoxGeometry(flapW, h, thick * 0.8), cardboardMat);
			rightFlap.position.set(w / 2 + 0.045, 0, d / 2 + 0.045);
			rightFlap.rotation.y = 0.55;
			boxRoot.add(rightFlap);
			
			const diorama = buildDioramaInterior(level, w, h, d);
			boxRoot.add(diorama);
			
			const hitbox = new THREE.Mesh(
				new THREE.BoxGeometry(w + 0.2, h + 0.2, d + 0.25),
				new THREE.MeshBasicMaterial({ visible: false })
			);
			hitbox.userData.boxRoot = boxRoot;
			boxRoot.add(hitbox);
			
			boxRoot.userData = {
				level,
				basePos: new THREE.Vector3(pos.x, pos.y, pos.z),
				baseRot: new THREE.Euler(0.05, pos.rotY, 0),
				phase: index * 1.6,
				hovered: false,
				hitbox
			};
			
			this.group.add(boxRoot);
			this.boxes.push(boxRoot);
		});
	}
	
	// ༘⋆ muestra u oculta las cajas y las devuelve a su sitio al salir
	setVisible(isVisible) {
		this.group.visible = isVisible;
		if (!isVisible) {
			this.enteringBox = null;
			this.boxes.forEach((box) => {
				box.position.copy(box.userData.basePos);
				box.rotation.copy(box.userData.baseRot);
				box.scale.set(1, 1, 1);
			});
		}
	}
	
	// ⋆˙⟡ marca cuál caja fue elegida para acercarla al centro
	enterBox(box) {
		this.enteringBox = box;
	}
	
	// ༘⋆ anima en cada frame cómo flotan, reaccionan al mouse o se seleccionan
	update(elapsedTime, pointer) {
		if (!this.group.visible) return;
		
		this.boxes.forEach((box) => {
			const data = box.userData;
			
			if (this.enteringBox === box) {
				box.position.x = THREE.MathUtils.lerp(box.position.x, 0, 0.055);
				box.position.y = THREE.MathUtils.lerp(box.position.y, 0.04, 0.055);
				box.position.z = THREE.MathUtils.lerp(box.position.z, 2.35, 0.055);
				box.rotation.x = THREE.MathUtils.lerp(box.rotation.x, 0.02, 0.06);
				box.rotation.y = THREE.MathUtils.lerp(box.rotation.y, 0, 0.06);
				box.rotation.z = THREE.MathUtils.lerp(box.rotation.z, 0, 0.06);
				box.scale.lerp(new THREE.Vector3(1.55, 1.55, 1.55), 0.055);
				return;
			}
			
			if (this.enteringBox && this.enteringBox !== box) {
				box.position.z = THREE.MathUtils.lerp(box.position.z, -1.2, 0.06);
				box.scale.lerp(new THREE.Vector3(0.45, 0.45, 0.45), 0.06);
				return;
			}
			
			const floatY = Math.sin(elapsedTime * 1.25 + data.phase) * 0.028;
			const floatZ = Math.cos(elapsedTime * 0.95 + data.phase) * 0.015;
			
			if (data.hovered) {
				const targetZ = data.basePos.z + 0.65;
				const targetY = data.basePos.y + floatY * 0.4 + 0.03;
				const targetRotY = data.baseRot.y * 0.2 + pointer.x * 0.28;
				const targetRotX = 0.04 - pointer.y * 0.2;
				
				box.position.z = THREE.MathUtils.lerp(box.position.z, targetZ, 0.1);
				box.position.y = THREE.MathUtils.lerp(box.position.y, targetY, 0.1);
				box.rotation.y = THREE.MathUtils.lerp(box.rotation.y, targetRotY, 0.1);
				box.rotation.x = THREE.MathUtils.lerp(box.rotation.x, targetRotX, 0.1);
				box.scale.lerp(new THREE.Vector3(1.14, 1.14, 1.14), 0.1);
			} else {
				const idleRotY = data.baseRot.y + Math.sin(elapsedTime * 0.75 + data.phase) * 0.045;
				const idleRotX = data.baseRot.x + Math.cos(elapsedTime * 0.65 + data.phase) * 0.025;
				
				box.position.z = THREE.MathUtils.lerp(box.position.z, data.basePos.z + floatZ, 0.08);
				box.position.y = THREE.MathUtils.lerp(box.position.y, data.basePos.y + floatY, 0.08);
				box.rotation.y = THREE.MathUtils.lerp(box.rotation.y, idleRotY, 0.08);
				box.rotation.x = THREE.MathUtils.lerp(box.rotation.x, idleRotX, 0.08);
				box.scale.lerp(new THREE.Vector3(1, 1, 1), 0.08);
			}
		});
	}
}