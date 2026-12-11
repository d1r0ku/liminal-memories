import * as THREE from 'three';

// ⋆˙⟡ maneja el hover y los clics sobre las cajitas flotantes
export class BoxInteractions {
	// ༘⋆ guarda las referencias de la cámara, el tooltip y activa los eventos
	constructor(camera, canvas, boxManager) {
		this.camera = camera;
		this.canvas = canvas;
		this.boxManager = boxManager;
		
		this.raycaster = new THREE.Raycaster();
		this.pointer = new THREE.Vector2(0, 0);
		this.hoveredBox = null;
		
		this.tooltip = document.getElementById('box-tooltip');
		this.tooltipTitle = document.getElementById('tooltip-title');
		this.tooltipDesc = document.getElementById('tooltip-desc');
		this.doorwayFade = document.getElementById('doorway-fade');
		
		this._bindEvents();
	}
	
	// ⋆˙⟡ escucha cuando mueves el mouse o haces clic en una caja para entrar al nivel
	_bindEvents() {
		window.addEventListener('pointermove', (e) => {
			this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
			this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
			this._checkHover();
		});
		
		window.addEventListener('click', (e) => {
			if (e.target.closest('button, a')) return;
			if (!document.body.classList.contains('view-inside')) return;
			if (this.boxManager.enteringBox) return;
			
			this._checkHover();
			
			if (this.hoveredBox) {
				const level = this.hoveredBox.userData.level;
				if (this.tooltip) this.tooltip.classList.add('hidden');
				document.body.style.cursor = 'default';
				
				this.boxManager.enterBox(this.hoveredBox);
				
				setTimeout(() => {
					if (this.doorwayFade) this.doorwayFade.classList.add('active');
				}, 780);
				
				setTimeout(() => {
					window.location.href = level.url;
				}, 1220);
			}
		});
	}
	
	// ༘⋆ revisa si el cursor está apuntando a alguna caja y muestra su etiquetita
	_checkHover() {
		if (!this.boxManager.group.visible || this.boxManager.enteringBox) {
			this.reset();
			return;
		}
		
		this.raycaster.setFromCamera(this.pointer, this.camera);
		const hitboxes = this.boxManager.boxes.map((b) => b.userData.hitbox);
		const intersects = this.raycaster.intersectObjects(hitboxes, false);
		
		const foundBox = intersects.length > 0 ? intersects[0].object.userData.boxRoot : null;
		
		if (foundBox !== this.hoveredBox) {
			if (this.hoveredBox) {
				this.hoveredBox.userData.hovered = false;
			}
			this.hoveredBox = foundBox;
			
			if (this.hoveredBox) {
				this.hoveredBox.userData.hovered = true;
				document.body.style.cursor = 'pointer';
				
				if (this.tooltip && this.tooltipTitle && this.tooltipDesc) {
					const lvl = this.hoveredBox.userData.level;
					this.tooltipTitle.textContent = lvl.title;
					this.tooltipDesc.textContent = lvl.subtitle;
					this.tooltip.classList.remove('hidden');
				}
			} else {
				document.body.style.cursor = 'default';
				if (this.tooltip) this.tooltip.classList.add('hidden');
			}
		}
	}
	
	// ⋆˙⟡ limpia cualquier selección activa y oculta el tooltip
	reset() {
		if (this.hoveredBox) {
			this.hoveredBox.userData.hovered = false;
			this.hoveredBox = null;
		}
		document.body.style.cursor = 'default';
		if (this.tooltip) this.tooltip.classList.add('hidden');
	}
}