// ⋆˙⟡ guarda la info, los colores y las entradas base de cada cajita/nivel
export const LEVELS_DATA = [
	// ༘⋆ nivel 37: poolrooms (olores y sabores favoritos)
	{
		id: 'poolrooms',
		title: 'Poolrooms',
		levelCode: 'Level 37',
		topic: 'favorite smells & tastes',
		description: 'warm turquoise water, echoey tiles and chlorine nostalgia.',
		url: 'levels/poolrooms.html',
		palette: {
			sky: '#88e3eb',
			wall: '#4cc9d4',
			floor: '#1ba3b5',
			accent: '#ff6b8b'
		},
		entries: [
			{
				id: 'pool-float',
				objectName: 'Pink Pool Float',
				title: 'Smell of rain on hot pavement & chlorine',
				date: '2026-12-09',
				content: 'Escribe aquí tu entrada sobre tus olores y sabores favoritos...'
			}
		]
	},
	
	// ⋆˙⟡ nivel 974: playrooms (animalitos favoritos)
	{
		id: 'playrooms',
		title: 'Playrooms',
		levelCode: 'Level 974',
		topic: 'favorite animals',
		description: 'soft pastel walls, plushies and quiet childhood afternoons.',
		url: 'levels/playrooms.html',
		palette: {
			sky: '#ffd6e7',
			wall: '#ffb8d6',
			floor: '#d9c2ff',
			accent: '#fff3a1'
		},
		entries: [
			{
				id: 'plush-bunny',
				objectName: 'Pastel Plushie',
				title: 'Why certain animals feel like little comfort spirits',
				date: '2026-12-09',
				content: 'Escribe aquí tu entrada sobre tus animales favoritos...'
			}
		]
	},
	
	// ༘⋆ frutiger aero: sky atrium (lugares raros y liminales favoritos)
	{
		id: 'frutiger-aero',
		title: 'Sky Atrium',
		levelCode: 'Frutiger Aero',
		topic: 'favorite weird places',
		description: 'glossy glass domes, floating bubbles, koi water and 2008 optimism.',
		url: 'levels/frutiger-aero.html',
		palette: {
			sky: '#7ed4ff',
			wall: '#b8ecff',
			floor: '#48c78e',
			accent: '#ff9d3b'
		},
		entries: [
			{
				id: 'glass-orb',
				objectName: 'Aqua Glass Sphere',
				title: 'Places that feel like a dream you visited once',
				date: '2026-12-09',
				content: 'Escribe aquí tu entrada sobre lugares raros y liminales favoritos...'
			}
		]
	},
	
	// ⋆˙⟡ biblioteca infinita: the end (cosas complejas y rabbit holes)
	{
		id: 'library',
		title: 'The End',
		levelCode: 'Infinite Library',
		topic: 'favorite complex things',
		description: 'endless bookshelves, humming CRT monitors and deep rabbit holes.',
		url: 'levels/library.html',
		palette: {
			sky: '#2c3545',
			wall: '#4a3b32',
			floor: '#2b221e',
			accent: '#6be89b'
		},
		entries: [
			{
				id: 'crt-terminal',
				objectName: 'Humming CRT Monitor',
				title: 'Systems, interpreters, music theory & weird mechanics',
				date: '2026-12-09',
				content: 'Escribe aquí tu entrada sobre cosas complejas que te fascinan...'
			}
		]
	}
];