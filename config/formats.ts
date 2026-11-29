	export const Formats: import('../sim/dex-formats').FormatList = [

		{
			section: "Dystoria",
		},
{
    name: "[Gen 9] [ND] Dystoria OU",
	mod: 'gen9',
	ruleset: ['Standard NatDex', 'Terastal Clause'],
	banlist: [
		'ND Uber', 'ND AG', 'Arena Trap', 'Moody', 'Power Construct', 'Shadow Tag', 'King\'s Rock',
		'Quick Claw', 'Razor Fang', 'Assist', 'Baton Pass', 'Last Respects', 'Shed Tail', 'Hitmonchan-Dystorian', 'Skelaymore',
		'Raichunite Y', 'Starminite', 'Absolite Z', 'Staraptite', 'Garchompite Z', 'Lucarionite Z', 'Barbaracite',
	],
	unbanlist: [
		// Pokemon Legends: Z-A Megas that are legal in Dystoria, with their Mega Stones.
		// Add or remove a pair to change which of them are legal (the forme and its stone go together).
		// Deliberately left out: Heatran, Darkrai, Magearna, Zeraora, Tatsugiri, Zygarde.
		'Raichu-Mega-X', 'Raichunite X',
		'Clefable-Mega', 'Clefablite',
		'Victreebel-Mega', 'Victreebelite',
		'Dragonite-Mega', 'Dragoninite',
		'Meganium-Mega', 'Meganiumite',
		'Feraligatr-Mega', 'Feraligite',
		'Skarmory-Mega', 'Skarmorite',
		'Chimecho-Mega', 'Chimechite',
		'Dusknoir-Mega', 'Dusknoite',
		'Froslass-Mega', 'Froslassite',
		'Emboar-Mega', 'Emboarite',
		'Excadrill-Mega', 'Excadrite',
		'Scolipede-Mega', 'Scolipite',
		'Scrafty-Mega', 'Scraftinite',
		'Eelektross-Mega', 'Eelektrossite',
		'Chandelure-Mega', 'Chandelurite',
		'Golurk-Mega', 'Golurkite',
		'Chesnaught-Mega', 'Chesnaughtite',
		'Delphox-Mega', 'Delphoxite',
		'Greninja-Mega', 'Greninjite',
		'Pyroar-Mega', 'Pyroarite',
		'Floette-Mega', 'Floettite',
		// Meowsticite is one stone for both formes, so it is only listed once
		'Meowstic-M-Mega', 'Meowsticite',
		'Meowstic-F-Mega',
		'Malamar-Mega', 'Malamarite',
		'Dragalge-Mega', 'Dragalgite',
		'Hawlucha-Mega', 'Hawluchanite',
		'Crabominable-Mega', 'Crabominite',
		'Golisopod-Mega', 'Golisopite',
		'Drampa-Mega', 'Drampanite',
		'Falinks-Mega', 'Falinksite',
		'Scovillain-Mega', 'Scovillainite',
		'Glimmora-Mega', 'Glimmoranite',
	],
},
{
	name: "[Gen 8] National Dex",
	mod: 'gen8',
	ruleset: ['Standard NatDex', 'Dynamax Clause'],
	banlist: ['ND Uber', 'ND AG', 'Arena Trap', 'Moody', 'Power Construct', 'Shadow Tag', 'King\'s Rock', 'Razor Fang', 'Quick Claw', 'Baton Pass'],
},
{
	// Nothing is banned: any Pokemon, any ability, any item, any move, any level, any EVs.
	// `debug: true` is what does it - the team validator skips every ban and every
	// legality check in a debug format, so there is no banlist to keep in sync.
	name: "[Gen 9] Dystoria Custom Game",
	mod: 'gen9',
	debug: true,
	// challenge-only: no ladder search, no tournaments
	searchShow: false,
	tournamentShow: false,
	rated: false,
	// debug skips every ban, but these two limits are still enforced by the engine itself
	ruleset: ['Team Preview', 'HP Percentage Mod', 'Cancel Mod', 'Max Move Count = 24'],
},
		{
	name: "[Gen 9] Dystoria Random Battle",
	mod: 'gen9',
	team: 'random',
	ruleset: ['PotD', 'Obtainable', 'Species Clause', 'HP Percentage Mod', 'Cancel Mod', 'Sleep Clause Mod', 'Illusion Level Mod', 'Terastal Clause'],
},
////////////////////////////////
// dystorian doubles testing //
//////////////////////////////
{
    name: "[Gen 9] [ND] Dystoria Doubles OU",
	mod: 'gen9',
	gameType: 'doubles',
	ruleset: ['Standard Doubles', 'NatDex Mod', 'Terastal Clause'],
	banlist: [
	// Banned pokemon
	'Annihilape', 'Arceus', 'Calyrex-Ice', 'Calyrex-Shadow', 'Deoxys-Attack', 'Dialga', 'Dialga-Origin', 'Espathra',
	'Eternatus', 'Genesect', 'Giratina', 'Giratina-Origin', 'Groudon', 'Ho-Oh', 'Koraidon', 'Kyogre', 'Kyurem-White',
	'Lugia', 'Lunala', 'Magearna', 'Melmetal', 'Mewtwo', 'Miraidon', 'Necrozma-Dawn-Wings', 'Necrozma-Dusk-Mane',
	'Palkia', 'Palkia-Origin', 'Rayquaza', 'Reshiram', 'Shedinja', 'Solgaleo', 'Stakataka', 'Urshifu',
	'Urshifu-Rapid-Strike', 'Xerneas', 'Yveltal', 'Zacian', 'Zacian-Crowned', 'Zamazenta', 'Zamazenta-Crowned',
	'Zekrom', 'Zygarde', 'Zygarde-10%', 'Zygarde-Complete', 'Shemurai', 'Skelaymore', 'Hitmonchan-Dystorian',

	// Banned abilities
	'Commander', 'Power Construct', 'Snow Cloak', 'Sand Veil',

	// Banned items
	'Gengarite', 'Metagrossite', 'Eevium Z', 'Bug Gem', 'Dark Gem', 'Dragon Gem', 'Electric Gem', 'Fairy Gem',
	'Fighting Gem', 'Fire Gem', 'Flying Gem', 'Ghost Gem', 'Grass Gem', 'Ground Gem', 'Ice Gem', 'Poison Gem',
	'Psychic Gem', 'Rock Gem', 'Steel Gem', 'Water Gem',

	// Banned moves
	'Assist', 'Coaching', 'Dark Void', 'Swagger', 'Minimize', 'Double Team', 'Acupressure',
	'Fissure', 'Guillotine', 'Horn Drill', 'Sheer Cold',
	],
	unbanlist: [
		'Raichu-Mega-X', 'Raichunite X',
		'Clefable-Mega', 'Clefablite',
		'Victreebel-Mega', 'Victreebelite',
		'Dragonite-Mega', 'Dragoninite',
		'Meganium-Mega', 'Meganiumite',
		'Feraligatr-Mega', 'Feraligite',
		'Skarmory-Mega', 'Skarmorite',
		'Chimecho-Mega', 'Chimechite',
		'Dusknoir-Mega', 'Dusknoite',
		'Froslass-Mega', 'Froslassite',
		'Emboar-Mega', 'Emboarite',
		'Excadrill-Mega', 'Excadrite',
		'Scolipede-Mega', 'Scolipite',
		'Scrafty-Mega', 'Scraftinite',
		'Eelektross-Mega', 'Eelektrossite',
		'Chandelure-Mega', 'Chandelurite',
		'Golurk-Mega', 'Golurkite',
		'Chesnaught-Mega', 'Chesnaughtite',
		'Delphox-Mega', 'Delphoxite',
		'Greninja-Mega', 'Greninjite',
		'Pyroar-Mega', 'Pyroarite',
		'Floette-Mega', 'Floettite',
		// Meowsticite is one stone for both formes, so it is only listed once
		'Meowstic-M-Mega', 'Meowsticite',
		'Meowstic-F-Mega',
		'Malamar-Mega', 'Malamarite',
		'Dragalge-Mega', 'Dragalgite',
		'Hawlucha-Mega', 'Hawluchanite',
		'Crabominable-Mega', 'Crabominite',
		'Golisopod-Mega', 'Golisopite',
		'Drampa-Mega', 'Drampanite',
		'Falinks-Mega', 'Falinksite',
		'Scovillain-Mega', 'Scovillainite',
		'Glimmora-Mega', 'Glimmoranite',
	],
},


];
