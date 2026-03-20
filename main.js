// Partie 1 — Principes fondamentaux de la FP 
console.log("=== Partie 1 ===");

//Exercice 1.1 — Pure vs impure
console.log("Exercice 1.1");

// Impure: modifie une variable externe
let compteur = 0;
function incrementerImpur() { compteur++; }

// Pure: prend une valeur, retourne une nouvelle valeur
const incrementerPur = x => x + 1;

// Tests
incrementerImpur();
console.log("compteur (impur):", compteur); 
console.log("incrementerPur(5):", incrementerPur(5)); 
console.log("compteur après appel pure (impur):", compteur); 

console.log("Transparence référentielle:", incrementerPur(5) + incrementerPur(5));

//Exercice 1.2 — Immutabilité d'un array
console.log("Exercice 1.2");

const ajouter = (arr, x) => [...arr, x];
const retirerIndex = (arr, i) => [...arr.slice(0, i), ...arr.slice(i + 1)];

const a = [1, 2, 3];
const b = ajouter(a, 4); 
const c = retirerIndex(b, 1); 

console.log({ a, b, c }); 
console.log("a est toujours:", a); 
console.log("b est nouveau:", b); 
console.log("c est nouveau:", c); 


//Partie 2 — Fonctions d’ordre supérieur et méthodes d’array
console.log("\n=== Partie 2 ===");

//Exercice 2.1 — map, filter, reduce
console.log("Exercice 2.1");

// Données de base
const nums = [1, 2, 3, 4, 5, 6];

const carres = nums.map(n => n * n);
const pairs = nums.filter(n => n % 2 === 0);
const somme = nums.reduce((acc, n) => acc + n, 0);

console.log({ carres, pairs, somme });

// Démonstration de la composition de fonctions
const sommeDesCarresPairs = nums
  .filter(n => n % 2 === 0)
  .map(n => n * n)
  .reduce((acc, n) => acc + n, 0);
console.log("Somme des carrés des nombres pairs:", sommeDesCarresPairs);

//Exercice 2.2  — find / some / every
console.log("Exercice 2.2");

const premierPair = nums.find(n => n % 2 === 0);
const aSup5 = nums.some(n => n > 5);
const tousPositifs = nums.every(n => n > 0);

console.log({ premierPair, aSup5, tousPositifs });

//Exercice 2.3 —Tri immuable et comparateur
console.log("Exercice 2.3");

const mots = ["zèbre", "Arbre", "avion", "Banane"];
const triCI = [...mots].sort((a, b) => a.localeCompare(b, "fr", { sensitivity: "base" }));
console.log({ mots, triCI });
console.log("Le tableau original n'a pas changé:", mots.join(', '));

//Partie 3 — Écrire des fonctions pures réutilisables
console.log("\n=== Partie 3 ===");

//Exercice 3.1 — Helpers immuables d’objets
console.log("Exercice 3.1");
const assoc = (obj, key, val) => ({ ...obj, [key]: val });
const dissoc = (obj, key) => { const { [key]: _, ...rest } = obj; return rest; };

const user = { id: 1, nom: "Lina", ville: "Paris" };
const user2 = assoc(user, "ville", "Lyon");
const user3 = dissoc(user2, "ville");
console.log({ user, user2, user3 });

console.log("\n--- Vérification d'immutabilité ---");
console.log("user.ville (original):", user.ville); 
console.log("user2.ville (nouveau):", user2.ville); 
console.log("user3 a la clé 'ville'?", user3.hasOwnProperty('ville'));

//Exercice 3.2 — Petits prédicats et utilitaires
console.log("Exercice 3.2");
const isNonEmptyStr = s => typeof s === "string" && s.trim().length > 0;
const isPositive = n => typeof n === "number" && n > 0;
console.log(isNonEmptyStr("  ok "), isPositive(3));

//Partie 4 — Composition et pipelines
console.log("\n=== Partie 4 ===");

//Exercice 4.1 
console.log("Exercice 4.1");

const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);
const compose = (...fns) => x => fns.reduceRight((v, f) => f(v), x);

const trim = s => s.trim();
const upper = s => s.toUpperCase();
const exclam = s => s + "!";

const nettoyer = pipe(trim, upper, exclam);
console.log(nettoyer("  hello  ")); 

// Démonstration de compose (ordre inverse)
const nettoyerCompose = compose(exclam, upper, trim);
console.log("compose(exclam, upper, trim)('  hello  '):", nettoyerCompose("  hello  "));

//Exercice 4.2 
console.log("Exercice 4.2");

const add = a => b => a + b; 
const inc = add(1);
console.log(inc(41));

// Autres exemples de style point-free
const multiply = a => b => a * b;
const double2 = multiply(2);
console.log("double2(5):", double2(5));


//Partie 5 — Currying et application partielle
console.log("\n=== Partie 5 ===");

//Exercice 5.1 
console.log("Exercice 5.1");

const multiplierPar = facteur => x => x * facteur;
const fois3 = multiplierPar(3);
const fois5 = multiplierPar(5);
const fois10 = multiplierPar(10);

console.log(fois3(10));
console.log("fois5(4):", fois5(4));   
console.log("fois10(7):", fois10(7));

//Exercice 5.2
console.log("Exercice 5.2");

const curry2 = fn => a => b => fn(a, b);
const somme2 = curry2((a, b) => a + b);
console.log(somme2(2)(5));

const add5 = somme2(5);
console.log("add5(10):", add5(10)); 
console.log("add5(20):", add5(20));

//Partie 6 — Cas pratiques: tableau d’objets (catalogue produits)
console.log("\n=== Partie 6 ===");

// Données de départ
const produits = [
  { id: 1, nom: "Stylo", cat: "Bureau", prix: 1.2, stock: 50 },
  { id: 2, nom: "Cahier", cat: "Bureau", prix: 2.5, stock: 0 },
  { id: 3, nom: "Clavier", cat: "Informatique", prix: 29.9, stock: 10 },
  { id: 4, nom: "Souris", cat: "Informatique", prix: 19.9, stock: 5 },
];

//Exercice 6.1 
console.log("Exercice 6.1");
const dispoTries = produits
  .filter(p => p.stock > 0)
  .sort((a, b) => a.cat.localeCompare(b.cat) || a.nom.localeCompare(b.nom));
console.log(dispoTries);
// Vérification que l'original n'a pas été modifié
console.log("\nLe tableau original reste intact:");
console.log("Original (premier élément):", produits[0]); 

//Exercice 6.2
console.log("Exercice 6.2");

const rechercher = (items, q) => {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return items.filter(p => 
    p.nom.toLowerCase().includes(s) || 
    p.cat.toLowerCase().includes(s)
  );
};
console.log('rechercher(produits, "info"):', rechercher(produits, "info"));

//Exercice 6.3
console.log("Exercice 6.3");
const valeurStock = produits.reduce((acc, p) => acc + p.prix * p.stock, 0);
const parCategorie = produits.reduce((acc, p) => ((acc[p.cat] ||= []).push(p), acc), {});
console.log({ valeurStock, parCategorie });

//Partie 7 — Impératif vs déclaratif
console.log("\n=== Partie 7 ===");

// Exercice 7.1
console.log("Exercice 7.1");

// Version impérative
function majStockImperatif(list, id, delta) {
  const res = [];
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    if (p.id === id) {
      // Créer une copie modifiée
      res.push({ ...p, stock: p.stock + delta });
    } else {
      res.push(p);
    }
  }
  return res;
}

// Style Déclaratif (FP)
const majStockFP = (list, id, delta) => 
  list.map(p => p.id === id ? { ...p, stock: p.stock + delta } : p);

// Comparaison des deux approches
console.log("Produits originaux:", produits);

const imperatifResult = majStockImperatif(produits, 3, -2); 
const fpResult = majStockFP(produits, 3, -2);

console.log("\nRésultat impératif:", imperatifResult);
console.log("Résultat FP:", fpResult);

// Vérification que les deux donnent le même résultat
console.log("\nMêmes résultats?", 
  JSON.stringify(imperatifResult) === JSON.stringify(fpResult));

// MINI-PROJET — Pipeline FP: gestion d’une liste d’utilisateurs
console.log("\n=== MINI-PROJET ===");

// Données de départ
const users = [
  { id: 1, prenom: "Lina", nom: "Durand", actif: true, age: 22 },
  { id: 2, prenom: "Amar", nom: "Kaci", actif: false, age: 19 },
  { id: 3, prenom: "Zoé", nom: "Martin", actif: true, age: 27 },
  { id: 4, prenom: "Ali", nom: "Ben", actif: true, age: 17 },
];

// Fonction de comparaison pour le tri par nom puis prénom
const byNomPrenom = (a, b) => 
  a.nom.localeCompare(b.nom) || a.prenom.localeCompare(b.prenom);

// 1. Filtrer les utilisateurs actifs et adultes (âge ≥ 18)
const actifsAdultes = users
  .filter(u => u.actif && u.age >= 18)
  .sort(byNomPrenom);

// 2. Produire des étiquettes "Nom Prénom (âge)"
const etiquettes = actifsAdultes
  .map(u => `${u.nom} ${u.prenom} (${u.age})`);

// 3. Calculer l'âge moyen des actifs adultes
const ageMoyen = actifsAdultes.reduce(
  (acc, u, i, arr) => acc + u.age / arr.length, 
  0
);

// 4. BONUS: GroupBy par tranche d'âge
const tranche = age => 
  age < 20 ? "<20" : age < 25 ? "20-24" : "25+";

const groupBy = (arr, keyFn) => 
  arr.reduce((acc, x) => {
    (acc[keyFn(x)] ||= []).push(x);
    return acc;
  }, {});

const groupes = groupBy(actifsAdultes, u => tranche(u.age));

// Affichage des résultats
console.log({ actifsAdultes, etiquettes, ageMoyen, groupes });

//Partie 8 — FP défensive (sécurité des données)
console.log("\n=== Partie 8 ===");

//Exercice 8.1
console.log("Exercice 8.1");
const get = (obj, path, def) => 
  path.split('.').reduce((acc, k) => acc?.[k], obj) ?? def;

const cfg = { 
  api: { 
    host: "localhost", 
    port: 3000 
  } 
};
console.log("get(cfg, 'api.port', 80):", get(cfg, "api.port", 80));    
console.log("get(cfg, 'db.port', 5432):", get(cfg, "db.port", 5432)); 
console.log("get(cfg, 'api.host', 'default'):", get(cfg, "api.host", "default"));

//Exercice 8.2
console.log("Exercice 8.2");

const normalizeNom = s => s.trim().replace(/\s+/g, ' ').toLowerCase();



const result1 = normalizeNom("  Jean  Dupont ");
const result2 = normalizeNom("  Jean  Dupont ");

console.log("normalizeNom('  Jean  Dupont '):", result1);     
console.log("Même appel, même résultat:", result2);           
console.log("Les résultats sont identiques?", result1 === result2); 

// Démonstration d'idempotence (appliquer plusieurs fois donne le même résultat)
console.log("\n--- Démonstration d'idempotence ---");
const texteOriginal = "  Hello   WORLD  !  ";
const uneFois = normalizeNom(texteOriginal);
const deuxFois = normalizeNom(uneFois);

console.log("Original:", texteOriginal);
console.log("Une fois:", uneFois);   