export const levels = [
	{
		id: "broken-dream",
		title: "A Broken Dream",
		description: "Hierba tibia, niebla densa y límites de velocidad absurdos.",
		boxColor: 0xd4a373,     // Tono cartón kraft
		skyColor: 0x98c1d9,     // Azul cielo nostálgico
		groundColor: 0x4f772d,  // Verde pasto
		props: [
			{ type: "speed_sign", text: "SPEED\nLIMIT\n100", x: 0.6, z: -0.4 },
			{ type: "uturn_sign", color: 0xe09f3e, x: -0.7, z: -0.2 }
		]
	},
	{
		id: "poolrooms",
		title: "Liminal Pools",
		description: "Azulejos húmedos bajo una luz artificial serena.",
		boxColor: 0xcccccc,     // Cartón blanco desteñido
		skyColor: 0xd8e2dc,     // Muros lila suave
		groundColor: 0x3d5a80,  // Agua turquesa profunda
		props: []
	}
];