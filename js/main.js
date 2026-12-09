// Theme Toggle Logic
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
	const isDay = document.body.classList.contains('theme-day');
	if (isDay) {
		document.body.classList.remove('theme-day');
		document.body.classList.add('theme-night');
		themeBtn.textContent = 'Day';
	} else {
		document.body.classList.remove('theme-night');
		document.body.classList.add('theme-day');
		themeBtn.textContent = 'Night';
	}
});

// House Enter / Leave Walking Transitions
const houseBtn = document.getElementById('interactive-house');
const leaveBtn = document.getElementById('leave-house-btn');
let isTransitioning = false;

houseBtn.addEventListener('click', () => {
	if (isTransitioning || document.body.classList.contains('view-inside')) return;
	isTransitioning = true;
	
	// 1. Inicia la caminata por el sendero hacia la puerta abierta
	document.body.classList.remove('walking-out');
	document.body.classList.add('walking-in');
	
	// 2. Al llegar al umbral (1.2s), funde suavemente hacia el interior
	setTimeout(() => {
		document.body.classList.add('door-fade-active');
	}, 1200);
	
	// 3. Revela el sótano limpio y sin borrosidad
	setTimeout(() => {
		document.body.classList.remove('view-outside', 'walking-in');
		document.body.classList.add('view-inside');
		leaveBtn.classList.remove('hidden');
		
		setTimeout(() => {
			document.body.classList.remove('door-fade-active');
			isTransitioning = false;
		}, 120);
	}, 1850);
});

leaveBtn.addEventListener('click', () => {
	if (isTransitioning || document.body.classList.contains('view-outside')) return;
	isTransitioning = true;
	leaveBtn.classList.add('hidden');
	
	// 1. Fundido suave al salir por la puerta
	document.body.classList.add('door-fade-active');
	
	// 2. Muestra el sendero y retrocede suavemente hasta el inicio
	setTimeout(() => {
		document.body.classList.remove('view-inside');
		document.body.classList.add('view-outside', 'walking-out');
		document.body.classList.remove('door-fade-active');
	}, 550);
	
	setTimeout(() => {
		document.body.classList.remove('walking-out');
		isTransitioning = false;
	}, 2000);
});

// Responsive Dynamic ViewBox: ajusta cielo y suelo sin recortar el ancho en móviles
function handleResponsiveViewBox() {
	const landscapeSvg = document.querySelector('.landscape-svg');
	const basementSvg = document.querySelector('.basement-svg');
	if (!landscapeSvg || !basementSvg) return;
	
	const w = window.innerWidth;
	const h = window.innerHeight;
	const ratio = h / w; // Por ejemplo, 16/9 = ~1.77 o 20/9 = ~2.22 en celulares altos
	
	// Si es pantalla panorámica (laptop o monitor de escritorio)
	if (w >= h || ratio <= 1.1) {
		landscapeSvg.setAttribute('viewBox', '0 0 1440 900');
		basementSvg.setAttribute('viewBox', '0 0 1280 720');
		return;
	}
	
	// Si es pantalla vertical (móvil o tablet en vertical):
	// Mantenemos TODO el ancho visible de 0 a 1440 para que las señales NUNCA se corten.
	const targetHeight = 1440 * ratio;
	// Centramos la casa verticalmente con suficiente cielo y sendero
	const startY = 380 - (targetHeight * 0.42);
	
	landscapeSvg.setAttribute('viewBox', `0 ${startY} 1440 ${targetHeight}`);
	
	// Para el sótano vertical:
	const targetBasementH = 1280 * ratio;
	const startBasementY = 380 - (targetBasementH * 0.45);
	basementSvg.setAttribute('viewBox', `0 ${startBasementY} 1280 ${targetBasementH}`);
}

window.addEventListener('resize', handleResponsiveViewBox);
window.addEventListener('orientationchange', handleResponsiveViewBox);
handleResponsiveViewBox();