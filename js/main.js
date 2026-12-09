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

// Auto-adapt SVG viewports for mobile portrait screens
function handleMobileViewBox() {
	const landscapeSvg = document.querySelector('.landscape-svg');
	const basementSvg = document.querySelector('.basement-svg');
	const isPortrait = window.innerWidth < window.innerHeight;
	
	if (!landscapeSvg || !basementSvg) return;
	
	if (isPortrait) {
		// En celular vertical enfocamos el tercio central donde están la casa, camino y señales
		landscapeSvg.setAttribute('viewBox', '260 50 920 850');
		basementSvg.setAttribute('viewBox', '240 0 800 720');
	} else {
		// En monitores o teléfono horizontal restauramos la vista panorámica completa
		landscapeSvg.setAttribute('viewBox', '0 0 1440 900');
		basementSvg.setAttribute('viewBox', '0 0 1280 720');
	}
}

// Ejecuta al cargar y cada vez que cambia el tamaño o se rota el teléfono
window.addEventListener('resize', handleMobileViewBox);
window.addEventListener('orientationchange', handleMobileViewBox);
handleMobileViewBox();