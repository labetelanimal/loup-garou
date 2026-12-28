// lib/werewolf/roles.ts
var e = /* @__PURE__ */ "wolf.villager.seer.witch.hunter.cupid.girl.protector.bear.fox.elder.angel.piper.wild.whitewolf.infect.sisters.knight.idiot.scapegoat.thief.judge.actor.servant.puppeteer.monkey.colossus".split("."), t = [
	{
		name: "Loup-Garou",
		camp: "wolves",
		color: "#9b202b",
		light: "#a11927",
		minimum: 5,
		timing: "Chaque nuit, avec la meute.",
		power: "Les Loups désignent ensemble une victime. Le narrateur enregistre leur choix.",
		limits: "Une seule victime pour toute la meute ; pas un autre Loup.",
		interactions: "La protection, la potion de vie, la résistance de l’Ancien et l’infection peuvent empêcher cette mort. La Petite Fille peut entrouvrir les yeux.",
		goal: "Éliminer tous les adversaires de la meute.",
		strength: -3
	},
	{
		name: "Villageois",
		camp: "village",
		color: "#b39549",
		light: "#e4d5ab",
		minimum: 5,
		timing: "Pendant le débat et le vote oral.",
		power: "Observe, débats et participe au vote pour identifier les Loups.",
		limits: "Aucun pouvoir nocturne.",
		interactions: "Peut devenir amoureux, charmé ou infecté.",
		goal: "Éliminer les Loups et les adversaires solitaires.",
		strength: 0
	},
	{
		name: "Voyante",
		camp: "village",
		color: "#724296",
		light: "#7135a2",
		minimum: 5,
		timing: "Chaque nuit, avant les Loups.",
		power: "Désigne un joueur. Le narrateur lui montre discrètement son rôle actuel et précise une éventuelle infection.",
		limits: "Un joueur par nuit ; pas soi-même.",
		interactions: "Une infection change le camp mais conserve le pouvoir. La mort de l’Ancien par le Village peut retirer ce pouvoir.",
		goal: "Aider le Village à identifier ses adversaires.",
		strength: 2
	},
	{
		name: "Sorcière",
		camp: "village",
		color: "#c85431",
		light: "#08785d",
		minimum: 5,
		timing: "Après l’attaque des Loups.",
		power: "Une potion de vie sauve la victime des Loups. Une potion de mort tue un autre joueur. Le narrateur mémorise les deux réserves.",
		limits: "Chaque potion ne sert qu’une fois. Utiliser les deux dans la même nuit dépend de l’option choisie. La vie ne sauve pas d’un poison ou du Loup Blanc.",
		interactions: "Peut se sauver. La potion de vie annule l’infection et restaure la résistance de l’Ancien. Une mort d’amoureux entraîne son partenaire.",
		goal: "Faire gagner son camp actuel.",
		strength: 3
	},
	{
		name: "Chasseur",
		camp: "village",
		color: "#747b38",
		light: "#737638",
		minimum: 5,
		timing: "Immédiatement après sa mort.",
		power: "Emporte un joueur vivant avec lui. Le narrateur résout ce tir avant les révélations.",
		limits: "Un seul tir, y compris lors d’une mort par amour. Aucun tir si son pouvoir a été perdu.",
		interactions: "Son tir peut déclencher une autre mort d’amoureux ou le tir d’un autre Chasseur. S’il tue l’Ancien, les pouvoirs du Village disparaissent.",
		goal: "Faire gagner son camp actuel.",
		strength: 1
	},
	{
		name: "Cupidon",
		camp: "village",
		color: "#5b9fcb",
		light: "#449ecb",
		minimum: 6,
		timing: "La première nuit uniquement.",
		power: "Lie deux joueurs, éventuellement lui-même. Le couple se reconnaît physiquement au signal du narrateur.",
		limits: "Exactement deux personnes différentes. Le lien dure toute la partie.",
		interactions: "La mort de l’un tue immédiatement l’autre. Deux amoureux de camps opposés doivent être les deux derniers survivants.",
		goal: "Village, sauf s’il appartient à un couple de camps opposés.",
		strength: 1
	},
	{
		name: "Petite Fille",
		camp: "village",
		color: "#293965",
		light: "#27335d",
		minimum: 7,
		timing: "Pendant l’appel collectif des Loups.",
		power: "Peut entrouvrir discrètement les yeux pour observer les Loups.",
		limits: "Aucune sélection sur le téléphone ; elle ne se fait pas passer pour un Loup. Le narrateur rappelle ce risque.",
		interactions: "Les Loups peuvent la choisir comme victime s’ils la repèrent. Un pouvoir perdu interdit d’espionner.",
		goal: "Aider le Village à identifier les Loups.",
		strength: 2
	},
	{
		name: "Salvateur",
		camp: "village",
		color: "#2e587e",
		light: "#184876",
		minimum: 6,
		timing: "Chaque nuit, avant l’attaque des Loups.",
		power: "Protège un joueur, éventuellement lui-même, de l’attaque collective des Loups.",
		limits: "Par défaut, pas la même personne deux nuits de suite. Cette variante est configurable.",
		interactions: "Ne protège ni du poison, ni du tir, ni du Loup Blanc, ni d’une mort d’amour. Empêche aussi l’infection liée à l’attaque.",
		goal: "Protéger son camp actuel.",
		strength: 2
	},
	{
		name: "Montreur d’Ours",
		camp: "village",
		color: "#9a4937",
		light: "#813d2e",
		minimum: 8,
		timing: "À chaque réveil, après toutes les morts.",
		power: "Le narrateur annonce un grognement si un voisin vivant immédiat est Loup. L’ordre autour de la table est utilisé.",
		limits: "Les joueurs morts sont ignorés. Aucune cible à sélectionner.",
		interactions: "Un Montreur infecté provoque lui-même le grognement. Le Loup Blanc compte comme Loup. Sans pouvoir, aucun grognement.",
		goal: "Aider le Village grâce aux places voisines.",
		strength: 2
	},
	{
		name: "Renard",
		camp: "village",
		color: "#bf6d30",
		light: "#23446c",
		minimum: 8,
		timing: "Chaque nuit, avant l’attaque des Loups.",
		power: "Désigne un joueur : le narrateur vérifie cette personne et ses deux voisins vivants immédiats.",
		limits: "S’il n’y a aucun Loup parmi ces personnes, il perd définitivement son pouvoir. Passer ne fait pas perdre le pouvoir.",
		interactions: "Les Loups transformés, infectés et le Loup Blanc sont détectés. Les morts ne comptent pas comme voisins.",
		goal: "Repérer les Loups sans perdre son pouvoir.",
		strength: 2
	},
	{
		name: "Ancien",
		camp: "village",
		color: "#398567",
		light: "#296c53",
		minimum: 8,
		timing: "Pouvoir passif à chaque résolution.",
		power: "Survit à la première attaque des Loups qui devrait effectivement le tuer.",
		limits: "Le poison, le vote, le Chasseur, le Loup Blanc et l’amour le tuent normalement.",
		interactions: "Tué par vote, poison ou Chasseur : les rôles d’origine villageoise perdent leurs pouvoirs, et l’Idiot déjà gracié meurt. Une potion de vie restaure sa résistance.",
		goal: "Faire gagner le Village.",
		strength: 2
	},
	{
		name: "Ange",
		camp: "solo",
		color: "#499dde",
		light: "#2872bf",
		minimum: 10,
		timing: "Au premier vote ; éventuellement la première nuit selon l’option.",
		power: "Gagne seul s’il est éliminé au premier vote. L’option « Ange : première nuit » étend ce succès à une mort nocturne.",
		limits: "Par défaut, seule l’élimination au premier vote compte. S’il survit à ce vote, il devient Villageois.",
		interactions: "La victoire est proposée après résolution des conséquences. Une infection lui retire son objectif solitaire.",
		goal: "Se faire éliminer au premier vote, puis Village s’il échoue.",
		strength: 0
	},
	{
		name: "Joueur de Flûte",
		camp: "solo",
		color: "#b83c87",
		light: "#b82c85",
		minimum: 10,
		timing: "Chaque nuit, après la Sorcière.",
		power: "Règle maison : charme exactement UNE personne par nuit. Les charmés se reconnaissent physiquement au signal du narrateur.",
		limits: "Ne peut pas se charmer ni recharmer quelqu’un. Peut passer. Aucun deuxième choix dans la même nuit.",
		interactions: "Gagne vivant lorsque tous les autres survivants sont charmés. Une infection change son objectif en victoire des Loups.",
		goal: "Être vivant et avoir charmé tous les autres survivants.",
		strength: -1
	},
	{
		name: "Enfant Sauvage",
		camp: "village",
		color: "#a84634",
		light: "#864333",
		minimum: 10,
		timing: "Choisit un modèle la première nuit.",
		power: "Désigne un autre joueur comme modèle. Tant que le modèle vit, l’Enfant appartient au Village.",
		limits: "Ne peut pas se choisir lui-même ; le modèle ne change plus après validation.",
		interactions: "À la mort du modèle, devient immédiatement Loup et rejoint les prochaines attaques. L’amour et le charme sont conservés.",
		goal: "Village, puis Loups si le modèle meurt.",
		strength: 0
	},
	{
		name: "Loup Blanc",
		camp: "solo",
		color: "#b55357",
		light: "#e6d9d5",
		minimum: 13,
		timing: "Avec les Loups chaque nuit, puis seul les nuits paires.",
		power: "Participe à l’attaque commune. Une nuit sur deux, peut tuer en plus un autre Loup vivant.",
		limits: "L’attaque supplémentaire vise un Loup. Aucun bonus la première nuit.",
		interactions: "Détecté comme Loup par le Renard et l’Ours. Sa victime supplémentaire n’est pas sauvée par le Salvateur ou la potion de vie.",
		goal: "Être le dernier survivant, ou gagner avec son amour de camp opposé.",
		strength: -3
	},
	{
		name: "Infect Père des Loups",
		camp: "wolves",
		color: "#842d34",
		light: "#741d2b",
		minimum: 13,
		timing: "Juste après le choix de la meute.",
		power: "Une fois dans la partie, peut transformer la victime de la meute en Loup au lieu de la tuer.",
		limits: "L’infection ne réussit pas si la cible est protégée ou sauvée. Le pouvoir est consommé seulement si l’infection réussit.",
		interactions: "La cible conserve son rôle et ses pouvoirs mais change de camp. L’Ancien infecté ne perd pas sa résistance.",
		goal: "Faire gagner les Loups.",
		strength: -4
	},
	{
		name: "Deux Sœurs",
		camp: "village",
		color: "#b19738",
		light: "#aa8732",
		minimum: 12,
		timing: "Ensemble la première nuit, puis selon l’option choisie.",
		power: "Les deux Sœurs ouvrent les yeux et se reconnaissent. Deux cartes sont nécessaires.",
		limits: "Aucune cible à sélectionner. La fréquence des rencontres peut être réglée à une seule fois ou toutes les trois nuits.",
		interactions: "Le lien n’entraîne aucune mort en chaîne. L’une peut être infectée sans changer le camp de l’autre.",
		goal: "Faire gagner chacune son camp actuel.",
		strength: 1
	},
	{
		name: "Chevalier à l’Épée Rouillée",
		camp: "village",
		color: "#b26d3b",
		light: "#8d512e",
		minimum: 12,
		timing: "Après sa mort par attaque de la meute.",
		power: "Contamine le premier Loup vivant rencontré après lui dans le sens des places confirmé. Ce Loup mourra au réveil suivant.",
		limits: "La mort est différée d’une nuit et seulement déclenchée par la meute.",
		interactions: "Protection et potion de vie n’arrêtent pas la maladie différée. Les morts et changements de camp sont pris en compte au moment de désigner le Loup.",
		goal: "Faire gagner le Village.",
		strength: 1
	},
	{
		name: "Idiot du Village",
		camp: "village",
		color: "#39877e",
		light: "#28776e",
		minimum: 8,
		timing: "Lors d’un vote le visant.",
		power: "À son premier vote fatal, son rôle est révélé : il survit mais perd définitivement le droit de vote.",
		limits: "Les autres causes de mort restent fatales. Variante : une seconde condamnation le tue.",
		interactions: "Si l’Ancien meurt par le Village alors que l’Idiot a été gracié, l’Idiot meurt aussi. Sans pouvoir, aucune grâce.",
		goal: "Faire gagner son camp actuel.",
		strength: 1
	},
	{
		name: "Bouc Émissaire",
		camp: "village",
		color: "#a4864a",
		light: "#856a35",
		minimum: 9,
		timing: "Lors d’une égalité au vote, si cette option est active.",
		power: "Meurt à la place des ex æquo. Avant la révélation, désigne les joueurs qui pourront voter au prochain vote.",
		limits: "Peut ne désigner personne : personne ne votera au prochain vote. Le narrateur annonce la restriction à voix haute.",
		interactions: "Déclenche l’amour et les conséquences de mort. Sans pouvoir ou option désactivée, le narrateur choisit le traitement de l’égalité.",
		goal: "Faire gagner son camp actuel.",
		strength: 0
	},
	{
		name: "Voleur",
		camp: "village",
		color: "#56547d",
		light: "#423d6b",
		minimum: 8,
		timing: "En premier, chaque nuit.",
		power: "Choisit un autre joueur vivant et échange sa carte avec lui. Le narrateur sélectionne cette personne.",
		limits: "Un échange possible par nuit. Le joueur volé devient Voleur et sera appelé en premier la nuit suivante.",
		interactions: "Le nouveau titulaire du rôle participe à son appel dès cette nuit. Chaque joueur peut revoir sa nouvelle carte.",
		goal: "Faire gagner le camp de sa nouvelle carte.",
		strength: 0
	},
	{
		name: "Juge Bègue",
		camp: "village",
		color: "#9b1f3a",
		light: "#7d1830",
		minimum: 8,
		timing: "Juste après une élimination par le vote du Village.",
		power: "Une seule fois dans la partie, fait le signe convenu avec le narrateur : un second vote a lieu immédiatement, sans débat.",
		limits: "Une seule fois. Seulement juste après un vote qui a éliminé quelqu’un. Le Juge doit être vivant.",
		interactions: "Le second vote suit les règles normales (Idiot, Bouc Émissaire, Chasseur, amoureux). Le signe est convenu en secret pendant la première nuit ou avant la partie.",
		goal: "Faire gagner le Village.",
		strength: 2
	},
	{
		name: "Comédien",
		camp: "village",
		color: "#2c44a0",
		light: "#22368a",
		minimum: 10,
		timing: "En début de nuit, pendant les trois premières nuits.",
		power: "Le narrateur lui montre des rôles du Village absents de la partie : 3 cartes mises de côté, ou tous les rôles débloqués selon le réglage. Chaque nuit, le Comédien en choisit un et utilise son pouvoir pendant cette nuit.",
		limits: "Chaque rôle ne sert qu’une fois. Après la troisième nuit, ou quand les trois rôles sont utilisés, il devient Simple Villageois.",
		interactions: "Rôles possibles : Voyante, Salvateur, Renard, Sorcière, Petite Fille, Montreur d’Ours, Singe Savant. Le rôle emprunté est appelé à sa place habituelle dans la nuit.",
		goal: "Faire gagner le Village.",
		strength: 2
	},
	{
		name: "Servante Dévouée",
		camp: "village",
		color: "#1f7480",
		light: "#185d66",
		minimum: 8,
		timing: "Juste avant la révélation d’un joueur éliminé par le vote.",
		power: "Se dévoile pour prendre le rôle de l’éliminé. Il meurt sans que son rôle soit connu ; elle joue désormais avec ce rôle.",
		limits: "Une seule fois, uniquement après un vote du Village. Elle prend le rôle dans son état actuel (potions utilisées, pouvoir perdu…).",
		interactions: "Si l’éliminé était Loup, elle change de camp. Elle ne devient pas amoureuse à sa place. Le pouvoir de mort de l’éliminé (Chasseur…) ne se déclenche pas : c’est elle qui le possède désormais.",
		goal: "Faire gagner son camp actuel.",
		strength: 1
	},
	{
		name: "Marionnettiste",
		camp: "village",
		color: "#5e2a6e",
		light: "#4a2058",
		minimum: 7,
		timing: "Pouvoir passif, à l’attaque des Loups.",
		power: "La première fois que la meute le tue, sa marionnette prend le coup : il survit.",
		limits: "Il devient muet : gestes et vote uniquement. Une seconde attaque de la meute le tue. Le poison, le vote et les autres morts le tuent normalement.",
		interactions: "Au réveil, le narrateur annonce que sa marionnette est détruite. Protection et potion de vie empêchent l’attaque, la marionnette reste alors intacte.",
		goal: "Faire gagner le Village.",
		strength: 1
	},
	{
		name: "Singe Savant",
		camp: "village",
		color: "#5f8a22",
		light: "#4a6d1a",
		minimum: 8,
		timing: "Une seule nuit dans la partie, au moment choisi.",
		power: "Espionne le rôle d’un joueur. S’il tombe sur un rôle du Village, il peut en espionner un autre, en chaîne.",
		limits: "S’il découvre un Loup (Loup Blanc, infecté et Enfant Sauvage compris), il meurt immédiatement. S’il découvre un solitaire encore actif (Ange avant le premier vote, Joueur de Flûte), il devient Simple Villageois.",
		interactions: "Un solitaire qui a perdu son objectif (Ange devenu Villageois) compte comme Village : la chaîne continue. Sa mort est annoncée au réveil.",
		goal: "Faire gagner le Village.",
		strength: 1
	},
	{
		name: "Colosse",
		camp: "village",
		color: "#c2561e",
		light: "#9e4518",
		minimum: 6,
		timing: "Après sa mort par attaque de la meute.",
		power: "Désigne un joueur au réveil. Si c’est un Loup, il l’emporte avec lui. Sinon, il meurt seul.",
		limits: "Seulement s’il est tué par la meute. Aucun effet s’il meurt par vote, poison, amour ou tir.",
		interactions: "Fonctionne comme le Chasseur mais ne touche que les Loups (Loup Blanc, infectés et Enfant Sauvage transformé compris).",
		goal: "Faire gagner le Village.",
		strength: 1
	}
], n = Object.fromEntries(e.map((e, n) => [e, {
	id: e,
	...t[n]
}])), r = [
	"thief",
	"actor",
	"cupid",
	"wild",
	"sisters",
	"protector",
	"seer",
	"monkey",
	"fox",
	"wolf",
	"infect",
	"whitewolf",
	"witch",
	"piper"
], i = [
	"seer",
	"protector",
	"fox",
	"witch",
	"girl",
	"bear",
	"monkey"
], a = {
	doublePotion: !0,
	repeatProtection: !1,
	angelNight: !1,
	sistersRepeat: !1,
	scapegoatTie: !0
}, o = {
	wolves: "Avantage Loups",
	"wolves-slight": "Léger avantage Loups",
	balanced: "Équilibré",
	"village-slight": "Léger avantage Village",
	village: "Avantage Village"
}, s = (t) => e.reduce((e, n) => e + (t[n] ?? 0), 0), c = (t, n) => e.every((e) => (t[e] ?? 0) === (n[e] ?? 0)), l = (e, t) => i.filter((r) => !e[r] && n[r].minimum <= t), u = (e, t, n = []) => {
	let r = l(e, t);
	return [.../* @__PURE__ */ new Set([...n.filter((e) => r.includes(e)), ...r])].slice(0, 3);
}, d = {
	wolf: -5.5,
	villager: 1,
	seer: 3,
	witch: 2.9,
	hunter: 1.9,
	cupid: .6,
	girl: 1.4,
	protector: 2.4,
	bear: 1.9,
	fox: 2,
	elder: 1.7,
	angel: 0,
	piper: -.6,
	wild: -.7,
	whitewolf: -3.7,
	infect: -8.5,
	sisters: 1.35,
	knight: 1.9,
	idiot: 1.2,
	scapegoat: .7,
	thief: .6,
	judge: 1.45,
	actor: 2.6,
	servant: .7,
	puppeteer: 1.5,
	monkey: 1.6,
	colossus: 1.65
}, f = [
	"seer",
	"fox",
	"bear",
	"girl",
	"monkey"
], p = [
	"witch",
	"protector",
	"elder",
	"puppeteer"
], m = [
	"hunter",
	"colossus",
	"knight"
];
function h(t, r, i = a) {
	let c = Math.max(1, r), l = s(t), u = (e) => !!t[e], h = (t.wolf ?? 0) + (t.infect ?? 0) + (t.whitewolf ?? 0), g = e.filter((e) => u(e) && n[e].minimum > c), _ = e.filter((e) => u(e) && n[e].camp === "solo"), v = f.filter(u), y = p.filter(u), b = m.filter(u), x = (e) => e.map((e) => n[e].name).join(", "), S = e.reduce((e, n) => e + d[n] * (t[n] ?? 0), 0), C = [];
	!v.length && !t.actor && (S -= 1.4, C.push("Aucun enquêteur : le Village doit se fier aux débats.")), v.length >= 3 ? (S += (v.length - 2) * 1.6, C.push("Les indices se recoupent : " + x(v) + ". Les Loups auront plus de mal à se cacher.")) : v.length && C.push("Pour démasquer les Loups : " + x(v) + "."), y.length >= 2 && (S += (y.length - 1) * .7, C.push("Plusieurs protections peuvent ralentir la meute : " + x(y) + ".")), t.seer && t.protector && (S += i.repeatProtection ? 1.55 : .5, C.push(i.repeatProtection ? "Le Salvateur peut protéger la Voyante chaque nuit." : "Le Salvateur peut couvrir la Voyante, mais pas deux nuits de suite.")), t.witch && !i.doublePotion && (S -= .45, C.push("La Sorcière doit répartir ses potions sur deux nuits.")), b.length >= 2 && (S += .6 * (b.length - 1), C.push("Plusieurs rôles peuvent riposter à leur mort : " + x(b) + ".")), (t.infect || t.wild) && (t.infect && t.wild && (S -= 1.25), C.unshift(t.infect && t.wild ? "L’infection et la perte du modèle de l’Enfant Sauvage peuvent ajouter deux Loups." : t.infect ? "L’Infect Père des Loups peut convertir une victime." : "Si son modèle meurt, l’Enfant Sauvage rejoint la meute.")), t.whitewolf && C.push("Le Loup Blanc chasse avec les Loups, mais peut aussi les éliminer."), _.length && C.push("Victoire individuelle possible : " + x(_) + ". La jauge compare seulement les deux camps.");
	let w = Math.max(1, Math.round(c / 4));
	C.unshift(h + (h === 1 ? " Loup" : " Loups") + " pour " + c + " joueurs. Repère : environ " + w + (w === 1 ? " Loup." : " Loups.")), g.length && C.unshift("En dessous du nombre conseillé : " + x(g) + ".");
	let T = l === c && h > 0 && h < c, E = Math.round(100 * S / c) / 100, D = E < -.85 ? "wolves" : E < -.35 ? "wolves-slight" : E <= .35 ? "balanced" : E <= .85 ? "village-slight" : "village", O = l === c ? T ? o[D] : "Composition impossible" : l < c ? "À compléter" : "Trop de cartes";
	return T || C.unshift(l === c ? h ? "Ajoute un adversaire à la meute." : "Ajoute au moins un Loup." : Math.abs(c - l) + (Math.abs(c - l) === 1 ? " carte à " : " cartes à ") + (l < c ? "ajouter." : "retirer.")), {
		verdict: D,
		label: O,
		index: E,
		gauge: T ? Math.max(-1, Math.min(1, E / 1.35)) : 0,
		reasons: C,
		locked: g,
		wolves: h,
		solos: _.length,
		complete: T
	};
}
var g = {
	5: ["seer", "hunter"],
	6: [
		"seer",
		"witch",
		"hunter",
		"protector"
	],
	7: [
		"seer",
		"witch",
		"hunter",
		"protector",
		"cupid"
	],
	8: [
		"seer",
		"witch",
		"hunter",
		"protector",
		"cupid",
		"girl"
	],
	9: [
		"seer",
		"witch",
		"hunter",
		"protector",
		"cupid",
		"girl",
		"scapegoat"
	],
	10: [
		"seer",
		"witch",
		"hunter",
		"protector",
		"cupid",
		"wild",
		"scapegoat"
	],
	11: [
		"seer",
		"witch",
		"hunter",
		"protector",
		"cupid",
		"bear",
		"elder"
	]
}, _ = [
	"seer",
	"witch",
	"hunter",
	"protector",
	"cupid",
	"bear",
	"elder",
	"idiot",
	"wild",
	"judge",
	"scapegoat",
	"knight",
	"servant",
	"colossus",
	"girl"
];
function v(e) {
	let t = e === 5 ? 1 : e <= 10 ? 2 : e <= 14 ? 3 : e <= 18 ? 4 : 5, n = e === 5 || e >= 15 ? 2 : +(e >= 10), r = {
		wolf: t,
		...n ? { villager: n } : {}
	};
	for (let i of g[e] ?? _.slice(0, e - t - n)) r[i] = 1;
	return r;
}
function y(e, t = !1) {
	return t ? x(e) : v(e);
}
function b(e) {
	let t = crypto.getRandomValues(new Uint32Array(e.length));
	for (let n = e.length - 1; n > 0; n--) {
		let r = t[n] % (n + 1);
		[e[n], e[r]] = [e[r], e[n]];
	}
	return e;
}
function x(t, r = {}, i = a, o = !1) {
	let l = e.filter((e) => n[e].minimum <= t && ![
		"wolf",
		"infect",
		"whitewolf",
		"villager"
	].includes(e)), d = [], p = Array.from(/* @__PURE__ */ new Set([Math.floor(t / 4), Math.ceil(t / 4)]));
	for (let e = 0; e < 180; e++) {
		let a = p[e % p.length], m = t >= 13 ? b(o ? ["whitewolf", "infect"] : [
			"wolf",
			"wolf",
			"whitewolf",
			"infect"
		])[0] : "wolf", g = { wolf: a };
		if (m !== "wolf" && (g.wolf = a - 1, g[m] = 1), t >= 10 && (g.villager = t >= 15 ? 2 : 1), t === 5) {
			if (a > 1) continue;
			g.villager = e % 4 ? 3 : 2;
		}
		t === 6 && a === 1 && (g.villager = 3);
		let _ = t - s(g);
		for (let e of b([...l])) {
			if (!_) break;
			let t = e === "sisters" ? 2 : 1;
			_ < t || (o || n[e].camp !== "solo" || !g.angel && !g.piper && !g.whitewolf) && (g[e] = t, _ -= t);
		}
		if (_ || c(g, r) || !f.some((e) => g[e]) || g.actor && u(g, t).length < 3 || o && ![
			"actor",
			"servant",
			"thief",
			"judge",
			"monkey",
			"infect",
			"whitewolf"
		].some((e) => g[e])) continue;
		let v = h(g, t, i);
		if (v.complete && v.verdict === "balanced" && !d.some((e) => c(g, e)) && d.push(g), d.length >= 6) break;
	}
	return b(d)[0] ?? v(t);
}
// lib/werewolf/engine.ts
var S = class extends Error {}, C = (e) => structuredClone(e);
function w(e, t) {
	if (!e) throw new S(t);
}
function T(e) {
	let t = e.config.order.filter((e) => r.includes(e));
	for (let e of r) if (!t.includes(e)) {
		let n = r.indexOf(e), i = r.slice(0, n).reverse().find((e) => t.includes(e));
		t.splice(i ? t.indexOf(i) + 1 : 0, 0, e);
	}
	return e.config.order = t, e.voteClosed === void 0 && (e.voteClosed = e.resolutionSource === "vote" && e.phase !== "night"), e;
}
function E(e) {
	return A(e) || e.role === "wild" ? "wolf" : e.camp === "solo" && e.power && (e.role === "angel" || e.role === "piper") ? "solo" : "village";
}
function D(e, t) {
	return {
		id: e,
		name: t,
		role: null,
		originalRole: null,
		camp: "village",
		alive: !0,
		power: !0,
		read: !1,
		publicRole: null,
		infected: !1,
		charmed: !1,
		elderHits: 0,
		graced: !1,
		shot: !1,
		mute: !1
	};
}
function O(e, t) {
	return w(Number.isInteger(t) && t >= 5 && t <= 20, "Choisis entre 5 et 20 joueurs."), {
		code: e,
		expected: t,
		phase: "lobby",
		players: [],
		config: {
			counts: y(t),
			spares: ["villager", "villager"],
			order: [...r],
			variants: { ...a },
			seatsConfirmed: !1,
			actorRoles: []
		},
		judgeUsed: !1,
		judgeReady: !1,
		secondVote: !1,
		voteTarget: null,
		servantWindow: !1,
		actorCards: [],
		actorRole: null,
		monkeyUsed: !1,
		notes: [],
		night: 0,
		day: 0,
		votes: 0,
		lovers: [],
		model: null,
		protection: null,
		lastProtection: null,
		potions: {
			life: !0,
			death: !0
		},
		infectUsed: !1,
		thiefDone: !1,
		cupidDone: !1,
		wolfTarget: null,
		witchSave: !1,
		poison: null,
		infectChoice: !1,
		whiteTarget: null,
		deferred: [],
		pending: [],
		interrupts: [],
		voters: null,
		nextVoters: null,
		steps: [],
		cursor: 0,
		choices: {},
		checkpoints: [],
		history: [],
		undo: [],
		reveal: null,
		ambient: {
			color: "#ffffff",
			at: 0
		},
		announcement: "",
		angelWin: null,
		ignoredVictory: null,
		winner: null
	};
}
function ee(e) {
	w(typeof e == "string", "Choisis un pseudo.");
	let t = e.normalize("NFKC").replace(/[\u0000-\u001f\u007f<>]/g, "").trim();
	return w(t.length >= 1 && t.length <= 20, "Le pseudo doit contenir de 1 à 20 caractères."), t;
}
function k(e, t, n = !1) {
	w(typeof t == "string", "Sélectionne un joueur.");
	let r = e.players.find((e) => e.id === t);
	return w(r, "Joueur introuvable."), n && w(r.alive, "Ce joueur est déjà mort."), r;
}
function A(e) {
	return e.camp === "wolves" || e.role === "whitewolf" && e.camp === "solo";
}
var j = (e, t) => e.alive && e.power && e.role === t;
function M(e, t, n = e.phase === "night" ? `Nuit ${e.night}` : `Jour ${e.day}`) {
	e.history.push({
		id: crypto.randomUUID(),
		text: t,
		label: n,
		at: Date.now()
	}), e.history.length > 500 && e.history.shift();
}
function N(e, t = !1) {
	let { undo: n, checkpoints: r, history: i, ...a } = e;
	return JSON.stringify({
		...a,
		...t ? { checkpoints: r } : {}
	});
}
function P(e, t) {
	let n = JSON.parse(t);
	return {
		...n,
		history: e.history,
		undo: e.undo,
		checkpoints: n.checkpoints ?? e.checkpoints.slice(0, n.cursor + 1)
	};
}
function F(e, t) {
	e.ambient = {
		color: t,
		at: Date.now() + 1200
	};
}
function I(e, t) {
	return t.map((t) => k(e, t).name).join(" et ");
}
function L(t) {
	return w(typeof t == "string" && e.includes(t), "Rôle inconnu."), t;
}
function R(e, t, n = 1, r = n) {
	return w(Array.isArray(t), "Sélectionne un joueur ou confirme « Aucune action »."), w(t.length > 0 || n === 0, "Aucun choix enregistré. Sélectionne un joueur ou confirme qu’aucune action n’a été effectuée."), w(t.length >= n && t.length <= r && new Set(t).size === t.length, `Sélectionne ${n === r ? n : `${n} à ${r}`} joueur${r > 1 ? "s" : ""} différent${r > 1 ? "s" : ""}.`), t.map((t) => k(e, t, !0));
}
function z(e, t) {
	e.role = t, e.camp = n[t].camp, e.power = !0;
}
function te(e) {
	return l(e.config.counts, e.expected);
}
function B(t) {
	T(t);
	let r = [], a = t.config.counts, o = Object.values(a).reduce((e, t) => e + (t ?? 0), 0);
	t.players.length !== t.expected && r.push(`${t.players.length}/${t.expected} joueurs dans la salle.`), o !== t.expected && r.push(`${o}/${t.expected} cartes sélectionnées.`), t.config.seatsConfirmed || r.push("Confirme le sens des places autour de la table.");
	for (let t of e) {
		let e = a[t] ?? 0;
		(!Number.isInteger(e) || e < 0 || e > 20) && r.push(`Nombre incorrect pour ${n[t].name}.`), ![
			"wolf",
			"villager",
			"sisters"
		].includes(t) && e > 1 && r.push(`${n[t].name} est unique.`);
	}
	(a.sisters ?? 0) !== 0 && a.sisters !== 2 && r.push("Les Deux Sœurs se jouent avec exactement deux cartes.");
	let s = t.config.order;
	for (let [e, t] of [
		["thief", "cupid"],
		["thief", "wild"],
		["thief", "sisters"],
		["thief", "protector"],
		["thief", "seer"],
		["thief", "fox"],
		["thief", "wolf"],
		["thief", "witch"],
		["thief", "piper"],
		["thief", "actor"],
		["thief", "monkey"],
		["actor", "protector"],
		["actor", "seer"],
		["actor", "fox"],
		["actor", "witch"],
		["actor", "monkey"],
		["actor", "wolf"],
		["seer", "wolf"],
		["fox", "wolf"],
		["wolf", "whitewolf"],
		["witch", "piper"],
		["protector", "wolf"],
		["wolf", "infect"],
		["infect", "witch"],
		["wolf", "witch"]
	]) s.indexOf(e) > s.indexOf(t) && r.push(`${n[e].name} doit être appelé avant ${n[t].name}.`);
	if ((a.actor ?? 0) > 0 && t.config.actorMode === "free") te(t).length < 3 && r.push("Comédien : il faut au moins 3 rôles libres et débloqués pour cette table.");
	else if ((a.actor ?? 0) > 0) {
		let e = t.config.actorRoles ?? [];
		(e.length !== 3 || new Set(e).size !== 3) && r.push("Choisis les 3 rôles mis de côté pour le Comédien.");
		for (let o of e) i.includes(o) ? (a[o] ?? 0) > 0 ? r.push(`${n[o].name} est déjà distribué : choisis un autre rôle pour le Comédien.`) : t.expected < n[o].minimum && r.push(`${n[o].name} est sous cadenas à ${t.expected} joueurs : choisis un autre rôle pour le Comédien.`) : r.push(`${n[o]?.name ?? o} ne peut pas être joué par le Comédien.`);
	}
	return [...new Set(r)];
}
function ne(e) {
	let t = [];
	for (let r of e.config.order) {
		let i = e.players.filter((e) => j(e, r)), a = "choice";
		if (r === "wolf" && (i = e.players.filter((e) => e.alive && A(e))), !(r === "thief" && e.thiefDone) && (r !== "cupid" || e.night === 1 && !e.cupidDone) && (r !== "wild" || e.night === 1 && e.model === null)) {
			if (r === "sisters") {
				if (e.night !== 1 && !(e.config.variants.sistersRepeat && (e.night - 1) % 3 == 0)) continue;
				a = "meeting";
			}
			if ((r !== "whitewolf" || e.night % 2 == 0) && (r !== "infect" || !e.infectUsed && e.wolfTarget) && (r === "witch" && !e.potions.life && !e.potions.death && (i = []), !(r === "actor" && (e.night > 3 || !(e.actorCards ?? []).length)) && (r === "monkey" && e.monkeyUsed && (i = []), i.length && t.push({
				key: r,
				role: r,
				actors: i.map((e) => e.id),
				kind: a,
				title: r === "wolf" ? "Appelez les Loups-Garous" : `Appelez ${n[r].name === "Deux Sœurs" ? "les Deux Sœurs" : n[r].name}`
			}), e.actorRole === r))) {
				let i = e.players.filter((e) => j(e, "actor"));
				i.length && t.push({
					key: `actor-${r}`,
					role: r,
					actors: i.map((e) => e.id),
					kind: "choice",
					borrowed: !0,
					title: `Appelez le Comédien · ${n[r].name}`
				});
			}
		}
	}
	return t;
}
function V(e) {
	let t = e.steps.slice(0, e.cursor), r = new Set(t.map((e) => e.key));
	e.steps = [...t, ...ne(e).filter((e) => !r.has(e.key))], e.loversPending || (e.cursor < e.steps.length ? F(e, n[e.steps[e.cursor].role].light) : F(e, "#182025"));
}
function re(e, t) {
	let n = e.players.filter((e) => e.alive), r = n.findIndex((e) => e.id === t);
	return r < 0 || n.length < 2 ? [] : [.../* @__PURE__ */ new Set([n[(r - 1 + n.length) % n.length], n[(r + 1) % n.length]])];
}
function ie(e) {
	if (e.model && !k(e, e.model).alive) for (let t of e.players) j(t, "wild") && !A(t) && (t.camp = "wolves", M(e, `${t.name} devient Loup : son modèle ${k(e, e.model).name} est mort.`, "Transformation"));
}
var ae = {
	wolves: "attaque des Loups",
	poison: "potion de mort",
	vote: "vote du Village",
	tie: "égalité au vote",
	hunter: "tir du Chasseur",
	love: "chagrin amoureux",
	whitewolf: "attaque du Loup Blanc",
	rust: "épée rouillée",
	elder: "conséquence de la mort de l’Ancien",
	correction: "correction du narrateur",
	colossus: "emporté par le Colosse",
	monkey: "curiosité du Singe Savant"
};
function H(e, t, r, i) {
	let a = [{
		id: t,
		cause: r,
		linked: i
	}];
	for (; a.length;) {
		let t = a.shift(), r = k(e, t.id);
		if (!r.alive) continue;
		if (t.cause === "wolves" && r.role === "elder" && r.power && r.elderHits === 0) {
			r.elderHits++, M(e, `${r.name}, l’Ancien, résiste à sa première attaque des Loups.`);
			continue;
		}
		if (t.cause === "wolves" && r.role === "puppeteer" && r.power && r.elderHits === 0) {
			r.elderHits++, r.mute = !0, e.notes = [...e.notes ?? [], `La marionnette de ${r.name} a été détruite : ${r.name} ne peut plus parler (gestes et vote seulement).`], M(e, `${r.name}, le Marionnettiste, survit : sa marionnette prend le coup. Il devient muet.`);
			continue;
		}
		r.alive = !1;
		let i = r.role;
		if (e.pending.push({
			id: r.id,
			name: r.name,
			role: i,
			camp: r.camp,
			reason: ae[t.cause],
			...t.linked ? { linked: t.linked } : {}
		}), M(e, `${r.name} meurt : ${ae[t.cause]}${t.linked ? ` ; amour de ${k(e, t.linked).name}` : ""}.`, t.linked ? "Conséquence" : void 0), i === "angel" && r.camp === "solo" && r.power && (t.cause === "vote" && e.votes === 0 || e.config.variants.angelNight && e.night === 1 && e.phase === "night") && (e.angelWin = r.id, e.angelWinCause = t.cause === "vote" ? "vote" : "night"), i === "hunter" && r.power && !r.shot && e.interrupts.push({
			kind: "hunter",
			id: r.id
		}), i === "scapegoat" && r.power && t.cause === "tie" && e.interrupts.push({
			kind: "scapegoat",
			id: r.id
		}), i === "colossus" && r.power && t.cause === "wolves" && e.interrupts.push({
			kind: "colossus",
			id: r.id
		}), i === "knight" && r.power && t.cause === "wolves") {
			let t = e.players.findIndex((e) => e.id === r.id), n;
			for (let r = 1; r < e.players.length; r++) {
				let i = e.players[(t + r) % e.players.length];
				if (i.alive && A(i)) {
					n = i;
					break;
				}
			}
			n && (e.deferred.push({
				id: n.id,
				due: e.night + 1
			}), M(e, `${n.name} est contaminé par l’épée rouillée : mort au réveil suivant.`, "Mort différée"));
		}
		if (i === "elder" && r.power && [
			"vote",
			"poison",
			"hunter"
		].includes(t.cause)) {
			for (let t of e.players) t.role && n[t.role].camp === "village" && (t.power = !1, t.role === "idiot" && t.graced && t.alive && a.push({
				id: t.id,
				cause: "elder"
			}));
			e.interrupts = e.interrupts.filter((t) => t.kind === "scapegoat" || k(e, t.id).power), M(e, "L’Ancien a été tué par le Village : les rôles d’origine villageoise perdent leurs pouvoirs.", "Conséquence");
		}
		if (e.lovers.includes(r.id)) for (let t of e.lovers) t !== r.id && k(e, t).alive && a.push({
			id: t,
			cause: "love",
			linked: r.id
		});
		ie(e);
	}
}
function U(e, t = !1) {
	if ([
		"lobby",
		"configuration",
		"distribution",
		"discovery",
		"night",
		"end"
	].includes(e.phase) || e.interrupts.length) return null;
	let n = JSON.stringify([
		e.players.map((e) => [
			e.id,
			e.alive,
			e.role,
			e.camp,
			e.charmed,
			e.power
		]),
		e.lovers,
		e.angelWin
	]);
	if (!t && e.ignoredVictory === n) return null;
	let r = e.players.filter((e) => e.alive), i = (e, t, r) => ({
		camp: e,
		reason: t,
		ids: r,
		key: n
	});
	if (e.angelWin) return i("L’Ange", `${k(e, e.angelWin).name} ${e.angelWinCause === "vote" ? "a été éliminé au premier vote du village." : e.angelWinCause === "night" ? "a été éliminé la première nuit." : "a rempli la condition de victoire de l’Ange."}`, [e.angelWin]);
	if (!r.length) return i("Aucun survivant", "Toutes les morts et leurs conséquences ont été résolues : personne ne survit.", []);
	let a = e.lovers.map((t) => k(e, t)), o = a.length === 2 && a[0].camp !== a[1].camp;
	if (o && r.length === 2 && a.every((e) => e.alive)) return i("Les Amoureux", `${I(e, e.lovers)} appartiennent à des camps opposés et sont les deux derniers survivants.`, e.lovers);
	let s = r.find((e) => e.role === "piper" && e.camp === "solo" && e.power);
	if (s && r.every((e) => e.id === s.id || e.charmed)) return i("Le Joueur de Flûte", `${s.name} est vivant et tous les autres survivants sont charmés.`, [s.id]);
	let c = r.find((e) => e.role === "whitewolf" && e.camp === "solo");
	return c && r.length === 1 ? i("Le Loup Blanc", `${c.name} est le dernier survivant.`, [c.id]) : r.every((e) => e.camp === "wolves") && !(o && a.every((e) => e.alive)) ? i("Les Loups-Garous", "Tous les adversaires de la meute ont été éliminés.", e.players.filter((e) => e.camp === "wolves").map((e) => e.id)) : !r.some((e) => A(e) || e.role === "piper" && e.camp === "solo" && e.power) && !(o && a.every((e) => e.alive)) ? i("Le Village", `Tous les Loups et les adversaires solitaires ont été éliminés. ${r.length} survivant${r.length > 1 ? "s" : ""} au Village.`, e.players.filter((e) => e.camp === "village" || e.role === "angel" && e.camp === "solo").map((e) => e.id)) : null;
}
function oe(e) {
	let t = e.wolfTarget ? k(e, e.wolfTarget) : null;
	t && (e.witchSave ? (t.role === "elder" && (t.elderHits = 0), M(e, `${t.name} a été attaqué puis sauvé par la Sorcière.`)) : t.id === e.protection ? M(e, `${t.name} a été attaqué mais protégé par le Salvateur.`) : e.infectChoice ? (t.camp = "wolves", t.infected = !0, e.infectUsed = !0, M(e, `${t.name} est infecté et rejoint les Loups en conservant son pouvoir.`, "Transformation")) : H(e, t.id, "wolves")), e.poison && H(e, e.poison, "poison"), e.whiteTarget && H(e, e.whiteTarget, "whitewolf");
	let n = e.deferred.filter((t) => t.due <= e.night);
	e.deferred = e.deferred.filter((t) => t.due > e.night);
	for (let t of n) H(e, t.id, "rust");
	e.lastProtection = e.protection, e.phase = "resolution", e.resolutionSource = "night", e.interrupts.some((e) => e.kind !== "scapegoat") && (e.villageAwake = !0, F(e, "#ffffff")), e.pending.length || M(e, "Personne ne meurt cette nuit.", `Nuit ${e.night}`);
}
function se(e) {
	let t = e.players.filter((t) => j(t, "bear") || e.actorRole === "bear" && j(t, "actor"));
	e.announcement = [t.some((t) => A(t) || re(e, t.id).some(A)) ? "L’Ours grogne." : t.length ? "L’Ours ne grogne pas." : "", ...e.notes ?? []].filter(Boolean).join(" "), e.notes = [], e.announcement && M(e, e.announcement, "Réveil");
	for (let t of e.players) if (t.alive && t.role === "actor" && (e.night >= 3 || !(e.actorCards ?? []).length)) {
		let n = t.power;
		z(t, "villager"), t.power = n, M(e, `${t.name}, le Comédien, a joué ses rôles : il devient Simple Villageois.`, "Transformation");
	}
	e.actorRole = null, e.phase = "day", e.day = e.night, e.voteClosed = !1, e.voters = e.nextVoters, e.nextVoters = null, e.steps = [], e.cursor = 0, e.checkpoints = [], F(e, "#ffffff");
}
function ce(e, t) {
	w(e.phase === "night", "Le village n’est pas dans une étape de nuit.");
	let r = e.steps[e.cursor];
	w(r, "Toutes les étapes ont été validées."), w(t.key === r.key, "Cette étape a changé. Vérifie le rôle appelé.");
	let i = t.none === !0;
	w(i || r.kind === "meeting" || Array.isArray(t.targets) || r.role === "witch" || r.role === "infect" || r.role === "thief" || r.role === "actor", "Aucun choix enregistré. Sélectionne un joueur ou confirme « Aucune action ».");
	let a = k(e, r.actors[0], !0);
	if (r.role === "actor") {
		if (!i) {
			let r = L(t.role);
			w((e.actorCards ?? []).includes(r), "Ce rôle n’est plus disponible pour le Comédien."), e.actorCards = (e.actorCards ?? []).filter((e) => e !== r), e.actorRole = r, M(e, `${a.name}, le Comédien, joue ${n[r].name} cette nuit.${r === "girl" ? " Il peut entrouvrir les yeux pendant l’appel des Loups." : r === "bear" ? " Le grognement sera calculé au réveil." : ""}`);
		}
	} else if (r.role === "monkey") {
		if (!i) {
			let i = R(e, t.targets, 1, e.players.length), o = /* @__PURE__ */ new Set();
			for (let [t, s] of i.entries()) {
				w(s.id !== a.id && !o.has(s.id), "Le Singe Savant espionne d’autres joueurs, une seule fois chacun."), o.add(s.id);
				let c = E(s);
				if (M(e, `${a.name}, le Singe Savant${r.borrowed ? " (Comédien)" : ""}, espionne ${s.name} : ${n[s.role].name}.`), c !== "village") {
					if (w(t === i.length - 1, "La chaîne s’arrête dès qu’un Loup ou un solitaire actif est découvert."), c === "wolf") M(e, `${a.name} a découvert un Loup : il meurt.`), H(e, a.id, "monkey");
					else {
						r.borrowed && (e.actorCards = []);
						let t = a.power;
						z(a, "villager"), a.power = t, M(e, `${a.name} a découvert un solitaire actif : il devient Simple Villageois.`, "Transformation");
					}
				}
			}
			r.borrowed || (e.monkeyUsed = !0);
		}
	} else if (r.role === "thief") {
		if (!i) {
			let r = R(e, t.targets)[0];
			w(r.id !== a.id, "Choisis une autre personne que le Voleur.");
			let i = r.role, o = r.camp, s = r.power, c = a.camp;
			[a.elderHits, r.elderHits] = [r.elderHits, a.elderHits], [a.infected, r.infected] = [r.infected, a.infected], [a.shot, r.shot] = [r.shot, a.shot], z(r, "thief"), r.camp = c, z(a, i), a.camp = o, a.power = s, M(e, `${a.name} prend la carte ${n[i].name} de ${r.name}, qui devient Voleur.`, "Échange");
		}
		e.thiefDone = !0;
	} else if (r.role === "cupid") i || (e.lovers = R(e, t.targets, 2).map((e) => e.id), e.loversPending = !0, M(e, `${I(e, e.lovers)} sont amoureux. Faites-les se reconnaître.`)), e.cupidDone = !0;
	else if (r.role === "wild") {
		if (!i) {
			let n = R(e, t.targets)[0];
			w(n.id !== a.id, "L’Enfant ne peut pas être son propre modèle."), e.model = n.id, M(e, `${a.name} choisit ${n.name} comme modèle.`);
		}
	} else if (r.role === "sisters") M(e, `${I(e, r.actors)} se reconnaissent : les Sœurs.`);
	else if (r.role === "protector") {
		if (!i) {
			let n = R(e, t.targets)[0];
			w(e.config.variants.repeatProtection || n.id !== e.lastProtection, "Le Salvateur a déjà protégé cette personne la nuit précédente."), e.protection = n.id, M(e, `${n.name} est protégé cette nuit.`);
		}
	} else if (r.role === "seer") {
		if (!i) {
			let r = R(e, t.targets)[0];
			w(r.id !== a.id, "La Voyante ne se choisit pas elle-même."), M(e, `${a.name} examine ${r.name} : ${n[r.role].name}, camp ${r.camp === "wolves" ? "Loups" : r.camp === "solo" ? "Solitaire" : "Village"}${r.infected ? " (infecté)" : ""}.`);
		}
	} else if (r.role === "fox") {
		if (!i) {
			let n = R(e, t.targets)[0], i = [n, ...re(e, n.id)], o = i.some(A);
			!o && !r.borrowed && (a.power = !1), M(e, `${a.name} sonde ${[...new Set(i.map((e) => e.name))].join(", ")} : ${o ? "au moins un Loup" : "aucun Loup — pouvoir du Renard perdu"}.`);
		}
	} else if (r.role === "wolf") {
		if (!i) {
			let n = R(e, t.targets)[0];
			w(!A(n), "La meute ne peut pas attaquer un autre Loup."), e.wolfTarget = n.id, M(e, `La meute désigne ${n.name}.`);
		}
	} else if (r.role === "infect") w(i || t.infect === !0, "Choisis infecter ou aucune action."), e.infectChoice = !i, i || M(e, `Infection demandée pour ${k(e, e.wolfTarget).name}, sous réserve des protections.`);
	else if (r.role === "whitewolf") {
		if (!i) {
			let n = R(e, t.targets)[0];
			w(A(n) && n.id !== a.id, "Le Loup Blanc doit choisir un autre Loup."), e.whiteTarget = n.id, M(e, `Le Loup Blanc désigne ${n.name}.`);
		}
	} else if (r.role === "witch") {
		if (!i) {
			let n = t.life === !0, r = R(e, t.targets ?? [], 0, 1);
			w(n || r.length, "Choisis une potion ou confirme « Aucune action »."), w(!(n && r.length) || e.config.variants.doublePotion, "La variante choisie interdit deux potions la même nuit."), n && (w(e.potions.life, "La potion de vie est déjà utilisée."), w(e.wolfTarget, "La meute n’a désigné personne."), e.potions.life = !1, e.witchSave = !0, M(e, `Potion de vie utilisée sur ${k(e, e.wolfTarget).name}.`)), r.length && (w(e.potions.death, "La potion de mort est déjà utilisée."), w(r[0].id !== e.wolfTarget, "La potion de mort vise un autre joueur que la victime des Loups."), e.potions.death = !1, e.poison = r[0].id, M(e, `Potion de mort utilisée sur ${r[0].name}.`));
		}
	} else if (r.role === "piper" && !i) {
		let n = R(e, t.targets)[0];
		w(n.id !== a.id && !n.charmed, "Choisis un autre joueur qui n’est pas déjà charmé."), n.charmed = !0, M(e, `${n.name} est charmé. Charmés vivants : ${e.players.filter((e) => e.alive && e.charmed).map((e) => e.name).join(", ")}.`);
	}
	i && M(e, `${n[r.role].name} : aucune action confirmée.`), e.choices[r.key] = C(t), e.cursor++, V(e), e.checkpoints[e.cursor] = N(e);
}
function le(t, i) {
	let o = T(C(t));
	if (w(typeof i.type == "string", "Action inconnue."), i.type === "notifyLovers") return w(o.phase === "night" && o.loversPending && o.cupidDone && o.lovers.length === 2, "Valide d’abord les deux amoureux pendant la nuit."), w(o.lovers.every((e) => k(o, e).alive), "Les deux amoureux doivent être vivants."), w(!o.loversSignal || Date.now() - o.loversSignal.at >= 5e3, "Attends quelques secondes avant de renvoyer le signal."), o.loversSignal = {
		id: crypto.randomUUID(),
		at: Date.now(),
		targets: [...o.lovers]
	}, M(o, "Signal privé envoyé aux amoureux."), o;
	if (i.type === "undo") {
		w(o.undo.length, "Aucune action à annuler.");
		let e = o.undo.pop();
		return o = P(o, e), M(o, "La dernière action a été annulée ; état précédent restauré.", "Correction"), o;
	}
	if (i.type === "rewind") {
		w(o.phase === "night", "Le retour à une étape est disponible pendant la nuit."), w(Number.isInteger(i.index) && Number(i.index) >= 0 && Number(i.index) < o.cursor, "Étape précédente introuvable.");
		let e = Number(i.index);
		return w(o.checkpoints[e], "Cette étape ne peut pas être restaurée."), o = P(o, o.checkpoints[e]), o.undo = [], M(o, "Retour à une étape nocturne : les choix suivants ont été annulés.", "Correction"), V(o), o;
	}
	let s = N(o, !0), c = (...e) => w(e.includes(o.phase), "Cette action est impossible à ce moment de la partie.");
	if (i.type === "config") {
		if (c("lobby", "configuration"), i.expected !== void 0 && (w(Number.isInteger(i.expected) && Number(i.expected) >= 5 && Number(i.expected) <= 20, "Choisis entre 5 et 20 joueurs."), o.expected = Number(i.expected)), i.counts !== void 0) {
			w(typeof i.counts == "object" && i.counts !== null && !Array.isArray(i.counts), "Composition invalide.");
			let e = {};
			for (let [t, n] of Object.entries(i.counts)) L(t), w(Number.isInteger(n) && Number(n) >= 0 && Number(n) <= 20, "Nombre de cartes invalide."), e[t] = Number(n);
			o.config.counts = e;
		}
		if (i.spares !== void 0 && (w(Array.isArray(i.spares) && i.spares.length === 2, "Il faut deux réserves."), o.config.spares = i.spares.map(L)), i.variants !== void 0) {
			w(i.variants && typeof i.variants == "object" && !Array.isArray(i.variants), "Options invalides.");
			for (let [e, t] of Object.entries(i.variants)) w(e in a && typeof t == "boolean", "Option inconnue."), o.config.variants[e] = t;
		}
		i.order !== void 0 && (w(Array.isArray(i.order) && i.order.length === r.length && new Set(i.order).size === r.length && i.order.every((e) => r.includes(e)), "L’ordre doit contenir chaque appel une seule fois."), o.config.order = i.order), i.seatsConfirmed !== void 0 && (o.config.seatsConfirmed = i.seatsConfirmed === !0), i.actorRoles !== void 0 && (w(Array.isArray(i.actorRoles) && i.actorRoles.length <= 3, "Le Comédien reçoit 3 rôles."), o.config.actorRoles = i.actorRoles.map(L)), i.actorMode !== void 0 && (w(i.actorMode === "reserved" || i.actorMode === "free", "Mode du Comédien inconnu."), o.config.actorMode = i.actorMode);
	} else if (i.type === "seats") c("lobby", "configuration"), w(Array.isArray(i.ids) && i.ids.length === o.players.length && new Set(i.ids).size === o.players.length, "Ordre des places invalide."), o.players = i.ids.map((e) => k(o, e)), o.config.seatsConfirmed = !1;
	else if (i.type === "rename") {
		c("lobby", "configuration");
		let e = k(o, i.id), t = ee(i.name);
		w(!o.players.some((n) => n.id !== e.id && n.name.toLocaleLowerCase("fr") === t.toLocaleLowerCase("fr")), "Ce pseudo est déjà utilisé."), M(o, `${e.name} devient ${t}.`, "Salle"), e.name = t;
	} else if (i.type === "remove") {
		c("lobby", "configuration");
		let e = k(o, i.id);
		o.players = o.players.filter((t) => t.id !== e.id), o.config.seatsConfirmed = !1, M(o, `${e.name} a été retiré de la salle.`, "Salle");
	} else if (i.type === "start") {
		c("lobby", "configuration");
		let t = B(o);
		w(!t.length, t.join(" "));
		let n = e.flatMap((e) => Array(o.config.counts[e] ?? 0).fill(e));
		for (let e = n.length - 1; e > 0; e--) {
			let t = crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0] % (e + 1);
			[n[e], n[t]] = [n[t], n[e]];
		}
		o.players = o.players.map((e, t) => {
			let r = D(e.id, e.name);
			return r.badge = e.badge, z(r, n[t]), r.originalRole = n[t], r;
		}), o.actorCards = (o.config.counts.actor ?? 0) > 0 ? o.config.actorMode === "free" ? te(o) : [...o.config.actorRoles ?? []] : [], o.actorRole = null, o.monkeyUsed = !1, o.judgeUsed = !1, o.judgeReady = !1, o.secondVote = !1, o.voteTarget = null, o.servantWindow = !1, o.notes = [], o.voteClosed = !1, o.dealId = crypto.randomUUID(), o.phase = "discovery", M(o, "Les cartes ont été distribuées secrètement.", "Distribution"), o.undo = [];
	} else if (i.type === "sleep" || i.type === "day") i.type === "day" && c("discovery"), c("discovery", "day"), o.phase === "discovery" && w(o.players.every((e) => e.read), "Chaque joueur doit avoir découvert sa carte."), o.villageAwake = !1, o.loversPending = !1, delete o.loversSignal, o.phase = "night", o.night++, o.day = o.night, o.thiefDone = !1, o.wolfTarget = null, o.witchSave = !1, o.poison = null, o.whiteTarget = null, o.infectChoice = !1, o.protection = null, o.steps = [], o.cursor = 0, o.choices = {}, o.pending = [], o.reveal = null, o.announcement = "", o.checkpoints = [], o.actorRole = null, o.notes = [], o.judgeReady = !1, o.secondVote = !1, o.servantWindow = !1, V(o), o.checkpoints[0] = N(o), M(o, "Le village s’endort.");
	else if (i.type === "loversReady") c("night"), w(o.loversPending, "Les amoureux se sont déjà reconnus."), o.loversPending = !1, delete o.loversSignal, V(o), o.checkpoints[o.cursor] = N(o), M(o, "Les amoureux se sont reconnus et se rendorment.");
	else if (i.type === "step") w(!o.loversPending, "Laisse les amoureux se reconnaître."), ce(o, i);
	else if (i.type === "resolveNight") c("night"), w(!o.loversPending, "Laisse les amoureux se reconnaître."), w(o.cursor === o.steps.length, "Valide chaque étape ou confirme qu’aucune action n’a été faite."), oe(o);
	else if (i.type === "interrupt") {
		c("resolution");
		let e = o.interrupts[0];
		w(e, "Aucune conséquence à résoudre.");
		let t = k(o, e.id);
		if (o.servantWindow = !1, e.kind === "hunter") {
			let e = i.none === !0 ? null : R(o, i.targets)[0];
			o.villageAwake = !0, F(o, "#ffffff"), t.shot = !0, o.interrupts.shift(), e ? H(o, e.id, "hunter") : M(o, `${t.name} : aucun tir confirmé par le narrateur.`, "Conséquence");
		} else if (e.kind === "colossus") {
			let e = i.none === !0 ? null : R(o, i.targets)[0];
			o.villageAwake = !0, F(o, "#ffffff"), o.interrupts.shift(), o.servantWindow = !1, e ? A(e) ? (M(o, `${t.name}, le Colosse, désigne ${e.name} : c’est un Loup, il l’emporte avec lui.`, "Conséquence"), H(o, e.id, "colossus")) : M(o, `${t.name}, le Colosse, désigne ${e.name} : ce n’est pas un Loup, le Colosse meurt seul.`, "Conséquence") : M(o, `${t.name}, le Colosse, ne désigne personne.`, "Conséquence");
		} else o.nextVoters = R(o, i.targets ?? [], 0, o.players.filter((e) => e.alive).length).map((e) => e.id), o.interrupts.shift(), M(o, `Le Bouc Émissaire autorise le prochain vote à : ${o.nextVoters.length ? I(o, o.nextVoters) : "personne"}.`, "Conséquence");
	} else if (i.type === "voteOpen") c("day"), w(o.night > 0, "Commence par la première nuit."), w(!o.voteClosed, "Le vote de ce jour est terminé."), o.phase = "vote", o.judgeReady = !1, o.secondVote = !1;
	else if (i.type === "voteCancel") c("vote"), w(!o.secondVote, "Le second vote est immédiat."), o.phase = "day";
	else if (i.type === "vote") {
		c("vote"), o.pending = [], o.reveal = null;
		let e = null;
		if (i.mode === "tie") {
			let t = o.players.find((e) => j(e, "scapegoat"));
			if (t && o.config.variants.scapegoatTie) e = t;
			else throw new S("Aucun Bouc Émissaire actif : relance le vote, ne tue personne ou départage manuellement.");
		} else i.mode === "none" ? M(o, "Le vote n’élimine personne.") : e = k(o, i.id, !0);
		if (o.voters !== null && o.voters.filter((e) => k(o, e).alive && !k(o, e).graced).length === 0 && w(i.mode === "none", "Aucun joueur n’a le droit de voter : personne ne peut être éliminé par ce vote."), e && (e.role === "idiot" && e.power && !e.graced && i.mode !== "tie" ? (e.graced = !0, o.reveal = {
			id: crypto.randomUUID(),
			at: 0,
			grace: !0,
			deaths: [{
				id: e.id,
				name: e.name,
				role: e.role,
				camp: e.camp,
				reason: "gracié — perd son droit de vote"
			}]
		}, M(o, `${e.name}, l’Idiot, est gracié et perd son droit de vote. Le narrateur doit révéler son rôle.`)) : (H(o, e.id, i.mode === "tie" ? "tie" : "vote"), e.alive || (o.voteTarget = e.id, o.judgeReady = !o.judgeUsed && !o.secondVote, o.servantWindow = o.players.some((t) => j(t, "servant") && t.id !== e.id)))), o.voteClosed = !0, o.votes++, o.votes === 1) for (let e of o.players) e.alive && e.role === "angel" && e.camp === "solo" && (z(e, "villager"), M(o, `${e.name}, l’Ange, devient Villageois après le premier vote.`, "Transformation"));
		e && o.pending.some((t) => t.id === e?.id) || (o.judgeReady = !1, o.servantWindow = !1), o.secondVote = !1, o.voters = null, o.phase = "resolution", o.resolutionSource = "vote";
	} else if (i.type === "reveal") {
		c("resolution"), w(!o.interrupts.length, "Résous d’abord les conséquences de mort."), w(o.pending.length || o.reveal?.grace, "Il n’y a aucune carte à révéler.");
		let e = o.reveal?.grace ? o.reveal.deaths : C(o.pending);
		o.reveal = {
			id: crypto.randomUUID(),
			at: Date.now() + 1600,
			deaths: e,
			...o.reveal?.grace ? { grace: !0 } : {}
		};
		for (let t of e) t.hidden || (k(o, t.id).publicRole = t.role);
		o.servantWindow = !1, o.phase = "reveal", F(o, "#211317"), M(o, "Le narrateur révèle les cartes.", "Révélation");
	} else if (i.type === "wake") {
		c("resolution", "reveal"), w(!o.interrupts.length, "Résous d’abord les conséquences de mort."), w(!o.pending.length || o.phase === "reveal", "Révèle d’abord les morts."), w(!o.reveal?.grace || o.phase === "reveal", "Révèle d’abord la grâce de l’Idiot.");
		let e = o.resolutionSource === "night";
		o.servantWindow = !1, o.judgeReady = !1, o.pending = [], o.reveal = null, e ? (se(o), o.choices = {}) : (o.phase = "day", F(o, "#ffffff"));
	} else if (i.type === "servant") {
		c("resolution"), w(o.resolutionSource === "vote" && o.servantWindow, "La Servante ne peut se dévoiler que juste après un vote, avant la révélation.");
		let e = o.players.find((e) => j(e, "servant"));
		w(e, "Aucune Servante Dévouée active.");
		let t = o.pending.find((e) => e.id === o.voteTarget);
		w(t && !t.hidden, "Le joueur éliminé par le vote est introuvable.");
		let r = k(o, t.id);
		w(r.id !== e.id, "La Servante ne peut pas prendre son propre rôle.");
		let i = r.power;
		z(e, r.role), e.camp = r.camp, e.power = i, e.elderHits = r.elderHits, e.shot = r.shot, e.infected = r.infected, e.role === "angel" && o.votes > 0 && z(e, "villager"), t.hidden = !0, t.takenBy = e.name, o.interrupts = o.interrupts.filter((e) => e.id !== r.id), o.servantWindow = !1, M(o, `${e.name}, la Servante Dévouée, se dévoile et prend le rôle de ${r.name} : ${n[e.role].name} (camp ${e.camp === "wolves" ? "Loups" : e.camp === "solo" ? "Solitaire" : "Village"}). ${r.name} meurt sans que son rôle soit révélé.`, "Servante");
	} else if (i.type === "judge") c("day", "resolution", "reveal"), w(o.judgeReady && !o.judgeUsed, "Le Juge Bègue ne peut agir que juste après une élimination par le vote, une seule fois."), w(o.players.some((e) => j(e, "judge")), "Aucun Juge Bègue vivant et actif."), w(!o.interrupts.length, "Résous d’abord les conséquences de mort."), o.phase === "resolution" && w(!o.pending.length && !o.reveal?.grace, "Révèle d’abord le joueur éliminé."), o.pending = [], o.reveal = null, o.judgeUsed = !0, o.judgeReady = !1, o.servantWindow = !1, o.secondVote = !0, o.phase = "vote", F(o, "#ffffff"), M(o, "Le Juge Bègue fait son signe : second vote immédiat, sans débat.", "Juge");
	else if (i.type === "continue") {
		let e = U(o, !0);
		w(e, "Aucune victoire n’a été détectée."), o.ignoredVictory = e.key, M(o, "Le narrateur poursuit la partie malgré une victoire potentielle.", "Arbitrage");
	} else if (i.type === "win") {
		w(!o.pending.length && !o.interrupts.length, "Termine les conséquences et les révélations avant d’annoncer la victoire.");
		let e = U(o, !0);
		w(e, "Aucune condition de victoire n’est remplie. Corrige les rôles ou les statuts si nécessaire."), o.winner = e, o.phase = "end", o.reveal = null, F(o, "#ffffff");
		for (let e of o.players) e.publicRole = e.role;
		M(o, `${e.camp} : ${e.reason}`, "Fin");
	} else if (i.type === "correct") {
		c("day", "night", "vote", "resolution", "reveal", "discovery");
		let e = k(o, i.id);
		i.role !== void 0 && z(e, L(i.role)), i.camp !== void 0 && (w([
			"village",
			"wolves",
			"solo"
		].includes(String(i.camp)), "Camp inconnu."), e.camp = i.camp), i.power !== void 0 && (w(typeof i.power == "boolean", "Statut de pouvoir invalide."), e.power = i.power), i.charmed !== void 0 && (w(typeof i.charmed == "boolean", "Statut de charme invalide."), e.charmed = i.charmed), i.alive === !0 && (e.alive = !0, e.publicRole = null, o.pending = o.pending.filter((t) => t.id !== e.id), o.interrupts = o.interrupts.filter((t) => t.id !== e.id)), i.alive === !1 && e.alive && H(o, e.id, "correction"), o.phase === "night" && (o.steps = [], o.choices = {}, o.cursor = 0, o.checkpoints = [], o.phase = o.pending.length ? "resolution" : "day", F(o, "#ffffff")), o.pending.length && (o.phase = "resolution", o.resolutionSource = "correction"), !e.alive && e.publicRole && (e.publicRole = e.role), o.ignoredVictory = null, ie(o), M(o, `Rôle ou statut corrigé pour ${e.name}. Une nuit en cours est interrompue ; les choix déjà consommés restent dans l’historique.`, "Correction");
	} else if (i.type === "restart") {
		c("end");
		let e = O(o.code, o.expected);
		e.config = C(o.config), e.config.seatsConfirmed = !1, e.players = o.players.map((e) => ({
			...D(e.id, e.name),
			badge: e.badge
		})), o = e, M(o, "Nouvelle partie avec les mêmes joueurs. Les cartes seront redistribuées au lancement.", "Salle");
	} else throw new S("Action inconnue.");
	return [
		"config",
		"seats",
		"rename",
		"remove",
		"start",
		"restart"
	].includes(i.type) || (o.undo = [...o.undo, s].slice(-20)), o;
}
function ue(e, t) {
	let n = k(e, t);
	return {
		...de(e),
		mode: "player",
		you: t,
		loversSignal: e.phase === "night" && e.loversPending && n.alive && e.lovers.includes(t) && e.loversSignal?.targets.includes(t) && e.loversSignal.targets.every((t) => e.lovers.includes(t)) && Date.now() - e.loversSignal.at < 3e4 ? {
			id: e.loversSignal.id,
			at: e.loversSignal.at
		} : null,
		me: {
			id: n.id,
			badge: n.badge,
			name: n.name,
			role: n.role,
			camp: n.camp,
			read: n.read,
			alive: n.alive || e.pending.some((e) => e.id === n.id) && e.phase !== "reveal",
			power: n.power,
			charmed: n.charmed
		},
		dealId: e.phase === "discovery" ? e.dealId : void 0,
		canAcknowledge: n.alive && e.phase === "discovery"
	};
}
function de(e) {
	let t = new Set(e.phase === "reveal" ? [] : e.pending.map((e) => e.id)), n = e.phase === "resolution" && (e.villageAwake === !0 || e.interrupts.some((e) => e.kind !== "scapegoat")), r = e.phase === "resolution" ? e.resolutionSource === "night" && !n ? "night" : "day" : e.phase;
	return {
		code: e.code,
		expected: e.expected,
		phase: r,
		awakening: n,
		voteClosed: !!e.voteClosed,
		day: e.day,
		night: e.night,
		ambient: n ? {
			color: "#ffffff",
			at: 0
		} : e.ambient,
		announcement: e.announcement,
		players: e.players.map((e) => ({
			id: e.id,
			name: e.name,
			alive: e.alive || t.has(e.id),
			read: e.read,
			role: e.publicRole,
			graced: e.graced && e.publicRole !== null,
			mute: !!e.mute && e.alive
		})),
		secondVote: !!e.secondVote && e.phase === "vote",
		compositionReady: !B(e).length,
		reveal: e.phase === "reveal" && e.reveal ? {
			...e.reveal,
			deaths: e.reveal.deaths.map((e) => e.hidden ? {
				...e,
				role: null,
				camp: null
			} : {
				...e,
				role: e.role,
				camp: e.camp
			})
		} : null,
		winner: e.winner,
		final: e.phase === "end" ? {
			players: e.players.map((e) => ({
				id: e.id,
				name: e.name,
				role: e.role,
				camp: e.camp,
				alive: e.alive
			})),
			events: e.history.filter((e) => !["Correction", "Arbitrage"].includes(e.label)).slice(-50)
		} : null
	};
}
function et(e) {
	T(e);
	let t = e.players.find((e) => j(e, "judge")), n = e.players.find((e) => j(e, "servant"));
	return {
		...de(e),
		judgeAvailable: !!t && !!e.judgeReady && !e.judgeUsed && !e.interrupts.length,
		judgeName: t?.name ?? null,
		servantAvailable: e.phase === "resolution" && !!e.servantWindow && !!n,
		servantName: n?.name ?? null,
		voteTarget: e.voteTarget ?? null,
		actorCards: e.actorCards ?? [],
		actorRole: e.actorRole ?? null,
		monkeyUsed: !!e.monkeyUsed,
		notes: e.notes ?? [],
		mode: "narrator",
		phase: e.phase,
		resolutionSource: e.resolutionSource,
		full: e.players,
		config: e.config,
		errors: B(e),
		loversPending: !!e.loversPending,
		step: e.loversPending ? null : e.steps[e.cursor] ?? null,
		steps: e.steps,
		cursor: e.cursor,
		pending: e.pending,
		interrupt: e.interrupts[0] ?? null,
		history: e.history,
		lovers: e.lovers,
		loversSignal: e.loversSignal ?? null,
		model: e.model,
		potions: e.potions,
		protection: e.protection,
		lastProtection: e.lastProtection,
		wolfTarget: e.wolfTarget,
		charmed: e.players.filter((e) => e.charmed).map((e) => e.id),
		deferred: e.deferred,
		voters: e.voters,
		nextVoters: e.nextVoters,
		canUndo: !!e.undo.length,
		victory: U(e),
		gracePending: e.phase === "resolution" && e.reveal?.grace === !0
	};
}
// lib/werewolf/api.ts
var W = 6048e5, tt = {
	"Cache-Control": "no-store, private, max-age=0",
	"X-Content-Type-Options": "nosniff",
	"Referrer-Policy": "no-referrer"
};
function G(e, t = 200, n) {
	return Response.json(e, {
		status: t,
		headers: {
			...tt,
			...n ? { "Set-Cookie": n } : {}
		}
	});
}
var K = (e = 32) => Array.from(crypto.getRandomValues(new Uint8Array(e)), (e) => e.toString(16).padStart(2, "0")).join("");
async function q(e) {
	return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))), (e) => e.toString(16).padStart(2, "0")).join("");
}
var J = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function nt() {
	return Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12)), (e) => J[e % 32]).join("");
}
function rt(e = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(5))) {
	let t = (e) => e << 1 & 31 ^ (e & 16 ? 5 : 0), n = 0, r = "";
	for (let i of e) {
		let e = i % 32;
		r += J[e], n = t(n) ^ e;
	}
	return r + J[t(n)];
}
function it(e) {
	if (typeof e != "string" || !/^[A-HJ-NP-Z2-9]{6}$/.test(e)) throw new S("Le code de salle contient 6 lettres ou chiffres.");
	return e;
}
function at(e) {
	return typeof e == "string" && /^[a-f0-9]{24}$/.test(e) ? e : null;
}
function ot(e, t) {
	return t ? e.headers.get("cookie")?.match(RegExp(`(?:^|;\\s*)lg_${t}=([a-f0-9]{64})(?:;|$)`))?.[1] ?? null : null;
}
function Y(e, t, n) {
	return `lg_${t}=${n}; HttpOnly; SameSite=Strict; Path=/api/werewolf; Max-Age=604800${new URL(e.url).protocol === "https:" ? "; Secure" : ""}`;
}
async function st(e, t) {
	return e.prepare("SELECT code,state,revision,updated_at FROM lg_rooms WHERE code=? AND updated_at>?").bind(t, Date.now() - W).first();
}
async function X(e, t, n) {
	let r = ot(e, n);
	return !r || !n || !t.auth[n] || t.auth[n].hash !== await q(r) ? null : t.auth[n];
}
async function Z(e, t, n, r) {
	if (e.live) return e.live.limit(t, n, r);
	let i = Date.now(), a = await e.prepare("INSERT INTO lg_limits (key,count,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN expires<? THEN 1 ELSE count+1 END, expires=CASE WHEN expires<? THEN ? ELSE expires END RETURNING count").bind(t, i + r, i, i, i + r).first();
	return !!a && a.count <= n;
}
async function Q(e, t, n, r) {
	await e.prepare("INSERT INTO lg_presence (session,room_code,player_id,seen_at) VALUES (?,?,?,?) ON CONFLICT(session) DO UPDATE SET seen_at=excluded.seen_at, room_code=excluded.room_code,player_id=excluded.player_id WHERE lg_presence.seen_at<?").bind(n, t, r.playerId, Date.now(), Date.now() - 8e3).run();
}
async function ct(e, t) {
	return [...(await e.prepare("SELECT session,player_id FROM lg_presence WHERE room_code=? AND seen_at>?").bind(t, Date.now() - 3e4).all()).results, ...e.live?.online() ?? []];
}
async function $(e, t, n, r) {
	let i = t.auth[n], a = await ct(e, t.game.code), o = [...new Set(a.flatMap((e) => e.player_id && t.auth[e.session]?.playerId === e.player_id ? [e.player_id] : []))];
	return {
		...i.playerId === null ? et(t.game) : ue(t.game, i.playerId),
		session: n,
		revision: r,
		online: o,
		serverTime: Date.now()
	};
}
async function lt(e, t) {
	try {
		let n = new URL(e.url), r = e.headers.get("origin");
		if (r && r !== n.origin) return G({ error: "Origine non autorisée." }, 403);
		if (e.method === "GET") {
			let r = it(n.searchParams.get("code")), i = at(n.searchParams.get("session"));
			if (!i) return G({ error: "Rejoins la salle pour retrouver ta place." }, 401);
			let a = await st(t, r);
			if (!a) return G({ error: "Salle introuvable ou expirée après 7 jours sans action." }, 404);
			let o = JSON.parse(a.state), s = await X(e, o, i);
			return s ? s.playerId && !o.game.players.some((e) => e.id === s.playerId) ? G({ error: "Tu as été retiré de cette salle." }, 403) : (await Q(t, r, i, s), G(await $(t, o, i, a.revision))) : G({
				missingCookie: !!o.auth[i] && !ot(e, i),
				error: "Tu as été déconnecté de cette salle. Ta place a été retirée ou reprise ailleurs."
			}, 401);
		}
		if (e.method !== "POST") return G({ error: "Méthode non autorisée." }, 405);
		if (!e.headers.get("content-type")?.startsWith("application/json")) return G({ error: "Format de requête invalide." }, 415);
		let i = await e.text();
		if (i.length > 16e3) return G({ error: "Requête trop longue." }, 413);
		let a = JSON.parse(i);
		if (!a || typeof a != "object" || Array.isArray(a)) return G({ error: "Requête invalide." }, 400);
		let o = a.operation;
		if (![
			"create",
			"join",
			"recover",
			"action",
			"acknowledge"
		].includes(o)) return G({ error: "Opération inconnue." }, 400);
		let s = at(a.session), c, l = await q(e.headers.get("cf-connecting-ip") ?? "local-preview");
		if (o === "create") {
			if (!await Z(t, `create:${l}`, 30, 36e5)) return G({ error: "Trop de créations de salles. Réessaie dans une heure." }, 429);
			let n = a.expected, r = K();
			s = K(12);
			let i = nt(), o = K();
			for (let a = 0; a < (t.live ? 1 : 16); a++) {
				let a = t.live?.code ?? rt(), c = {
					game: O(a, n),
					pinHash: await q(o + i),
					longSecret: !0,
					salt: o,
					auth: { [s]: {
						hash: await q(r),
						playerId: null
					} },
					transfers: {},
					recent: {}
				};
				if ((await t.prepare("INSERT OR IGNORE INTO lg_rooms (code,state,revision,updated_at) VALUES (?,?,0,?)").bind(a, JSON.stringify(c), Date.now()).run()).meta.changes) return await Q(t, a, s, c.auth[s]), t.live || (await t.prepare("DELETE FROM lg_rooms WHERE updated_at<?").bind(Date.now() - W).run(), await t.prepare("DELETE FROM lg_presence WHERE seen_at<?").bind(Date.now() - W).run(), await t.prepare("DELETE FROM lg_limits WHERE expires<?").bind(Date.now()).run()), G({
					...await $(t, c, s, 0),
					pin: i
				}, 201, Y(e, s, r));
			}
			return G({ error: "Impossible de créer une salle. Réessaie." }, 503);
		}
		let u = it(a.code), d = typeof a.pin == "string" ? a.pin.replace(/[ -]/g, "").toUpperCase() : "", f = /^[0-9]{6}$/.test(d);
		if (o === "recover") {
			if (!f && !/^[A-HJ-NP-Z2-9]{12}$/.test(d)) return G({ error: "Vérifie le format du code narrateur." }, 400);
			let e = typeof a.browser == "string" && /^[a-f0-9]{32}$/.test(a.browser) ? await q(a.browser) : null;
			if (!await Z(t, "recovery:" + (f ? "legacy:" + l : e ? "device:" + e : "network:" + l), 5, 9e5)) return G({ error: "Trop de tentatives. Réessaie dans 15 minutes depuis ce navigateur." }, 429);
		}
		if (o === "join" && !await Z(t, `join:${l}`, 180, 9e5)) return G({ error: "Trop de tentatives. Réessaie dans 15 minutes." }, 429);
		for (let n = 0; n < (o === "acknowledge" ? 24 : 4); n++) {
			let n = await st(t, u);
			if (!n) return G({ error: "Salle introuvable ou expirée." }, 404);
			let r = JSON.parse(n.state), i = await X(e, r, s);
			if (o === "join") {
				if (i && s) return await Q(t, u, s, i), G(await $(t, r, s, n.revision));
				let o = ee(a.name), l = r.game.players.find((e) => e.name.toLocaleLowerCase("fr") === o.toLocaleLowerCase("fr"));
				if (l) {
					for (let [i, a] of Object.entries(r.auth)) if (a.playerId === l.id && await X(e, r, i)) return await Q(t, u, i, a), G(await $(t, r, i, n.revision));
					if (!r.transfers[l.id] || r.transfers[l.id] < Date.now()) return G({ error: "Ce pseudo est déjà utilisé. Choisis une variante ou demande au narrateur d’autoriser la reconnexion." }, 409);
					delete r.transfers[l.id];
					for (let [e, t] of Object.entries(r.auth)) t.playerId === l.id && delete r.auth[e];
				} else {
					if (!["lobby", "configuration"].includes(r.game.phase)) return G({ error: "La partie a commencé. Le narrateur peut autoriser la récupération d’une place existante." }, 409);
					if (r.game.players.length >= r.game.expected) return G({ error: "La salle a atteint le nombre de joueurs prévu." }, 409);
					l = D(crypto.randomUUID(), o), r.game.players.push(l), r.game.config.seatsConfirmed = !1;
				}
				r.lastBadge = Math.max(r.lastBadge ?? 0, ...r.game.players.map((e) => e.badge ?? 0)) + 1, l.badge = r.lastBadge, s = K(12);
				let d = K();
				i = {
					hash: await q(d),
					playerId: l.id
				}, r.auth[s] = i, c = Y(e, s, d);
			} else if (o === "recover") {
				if (!!r.longSecret === f || await q(r.salt + d) !== r.pinHash) return G({ error: "Code de salle ou code narrateur incorrect." }, 403);
				for (let [e, t] of Object.entries(r.auth)) t.playerId === null && delete r.auth[e];
				s = K(12);
				let t = K();
				i = {
					hash: await q(t),
					playerId: null
				}, r.auth[s] = i, c = Y(e, s, t);
			} else {
				if (!i || !s) return G({ error: "Cette place n’est pas autorisée sur cet appareil." }, 401);
				if (typeof a.requestId != "string" || !/^[a-zA-Z0-9-]{16,80}$/.test(a.requestId)) return G({ error: "Identifiant d’action invalide." }, 400);
				let e = s + ":" + a.requestId, c = await q(JSON.stringify([o, a.action ?? null]));
				if (r.recent[e]) return r.recent[e] === c ? G(await $(t, r, s, n.revision)) : G({ error: "Cet identifiant a déjà servi pour une autre action." }, 409);
				if (o === "action" && i.playerId !== null) return G({ error: "Seul le narrateur peut piloter la partie." }, 403);
				if (o === "action" && a.revision !== n.revision) return G({ error: "La salle a avancé. Vérifie la mise à jour puis réessaie." }, 409);
				if (o === "acknowledge") {
					if (i.playerId === null) return G({ error: "Le narrateur ne reçoit pas de carte." }, 403);
					let e = r.game.players.find((e) => e.id === i.playerId);
					if (!e || !e.alive || r.game.phase !== "discovery") return G({ error: "Tu ne peux pas modifier la partie à ce moment." }, 403);
					if (a.dealId !== void 0 && a.dealId !== (r.game.dealId ?? null)) return G({ error: "Cette carte appartient à la partie précédente." }, 409);
					if (e.read) return G(await $(t, r, s, n.revision));
					e.read = !0;
				} else {
					if (i.playerId !== null) return G({ error: "Seul le narrateur peut piloter la partie." }, 403);
					let e = a.action;
					if (!e || typeof e != "object" || Array.isArray(e)) return G({ error: "Action invalide." }, 400);
					if (e.type === "transfer") {
						let t = r.game.players.find((t) => t.id === e.id);
						if (!t) return G({ error: "Joueur introuvable." }, 400);
						r.transfers[t.id] = Date.now() + 3e5;
					} else {
						if (e.type === "start") {
							let e = await ct(t, u);
							if (!r.game.players.every((t) => e.some((e) => e.player_id === t.id && r.auth[e.session]?.playerId === t.id))) return G({ error: "Tous les joueurs doivent être connectés pour lancer la partie." }, 409);
						}
						if (r.game = le(r.game, e), e.type === "remove" && typeof e.id == "string") {
							delete r.transfers[e.id];
							for (let [t, n] of Object.entries(r.auth)) n.playerId === e.id && delete r.auth[t];
						}
					}
				}
				r.recent[e] = c;
				let l = Object.keys(r.recent);
				for (let e of l.slice(0, Math.max(0, l.length - 150))) delete r.recent[e];
			}
			if ((await t.prepare("UPDATE lg_rooms SET state=?, revision=revision+1, updated_at=? WHERE code=? AND revision=?").bind(JSON.stringify(r), Date.now(), u, n.revision).run()).meta.changes && s && i) return await Q(t, u, s, i), G(await $(t, r, s, n.revision + 1), 200, c);
		}
		return G({ error: "Une autre action a modifié la salle. Actualise et réessaie." }, 409);
	} catch (e) {
		return e instanceof S ? G({ error: e.message }, 400) : e instanceof SyntaxError ? G({ error: "Requête invalide." }, 400) : (console.error("Werewolf request failed", e instanceof Error ? e.message : "unknown"), G({ error: "La connexion à la salle est momentanément indisponible. Réessaie." }, 503));
	}
}
// selfhost/worker.ts
var ut = { async fetch(e, t) {
	let n = new URL(e.url);
	return n.pathname === "/api/werewolf" ? lt(e, t.DB) : n.pathname === "/loup-garou" || n.pathname === "/loup-garou/" ? (n.pathname = "/", t.ASSETS.fetch(new Request(n, e))) : new Response("Introuvable", {
		status: 404,
		headers: {
			"Cache-Control": "no-store",
			"X-Content-Type-Options": "nosniff"
		}
	});
} };
export { ut as default };
