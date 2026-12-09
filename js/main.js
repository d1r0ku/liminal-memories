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

// Centrar vista panorámica automáticamente en móviles verticales
function centerMobileScroll() {
	if (window.innerWidth <= 768 && window.innerHeight > window.innerWidth) {
		const landscape = document.getElementById('landscape-background');
		const basement = document.getElementById('basement-interior');
		
		if (landscape) {
			landscape.scrollLeft = (landscape.scrollWidth - landscape.clientWidth) / 2;
		}
		if (basement) {
			// Centra ligeramente hacia la escalera y el cuarto azul donde está Soku
			basement.scrollLeft = (basement.scrollWidth - basement.clientWidth) * 0.58;
		}
	}
}

window.addEventListener('load', centerMobileScroll);
window.addEventListener('resize', centerMobileScroll);