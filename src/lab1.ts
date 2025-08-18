/**
 * =============================
 *  PREGUNTA 1
 * =============================
 * 
 * A) Que sea de tipado estático significa que TypeScript agrega reglas de tipos de las variables, 
 * haciendo que se identifiquen errores en tiempo de compilación, sin ejecutar el código.
 * 
 * B) 
 * Any: Este tipo permite que una variable pueda contener cualquier tipo de dato (supertipo y subtipo de cualquier dato). 
 * Se puede usar cuando no se desea que un valor particular genere errores de verificación de tipos.
 * 
 * Unkwnown: Este tipo representa cualquier valor. Es similar a any, pero es más seguro, ya que no se puede realizar cualquier operación sobre él sin
 * antes verificar los tipos.
 * 
 * En el programa, la función printData que recibe un parámetro unknown, va a arrojar un error en tiempo de compilación, pues habría que
 * refinar el tipo primero para poder usarla como se espera (data se interpreta de tipo unknown no string, que es lo que espera toUpperCase). En cambio,
 * printData que recibe any, no arroja error primeramente (compila), pero de cualquier forma puede fallar en runtime si el valor no es el esperado
 * (como ocurre en el ejemplo cuando se aplica sobre el número 42).
 * 
 * C) Que TypeScript compare tipos de forma estructural significa que se basa en la forma (o estructura) del tipo para determinar la compatibilidad entre,
 * tipos, y no en su nombre. Así, dos tipos son compatibles si la forma de uno es un subconjunto de la forma del otro. El siguiente ejemplo es válido pues caballo
 * tiene todas las propiedades que Corredor exige: 
 * 
 * interface Corredor {
 *   nombre: string;
 * }
 * const Caballo = {
 *  nombre: 'Maruzensky',
 *  edad: 18,
 * };
 * 
 * function correr(c: Corredor) {
 *  console.log(c.nombre + "está corriendo");
 * }
 * 
 * correr(Caballo); 
 */


/**
 * =============================
 *  PREGUNTA 2
 * =============================
 */

const data = require('../bakemons.json') as Bakemon[]

interface Bakemon {
  id: number;
  type: bakemonType;
  secondary_type?: bakemonType;
  name:string;
  stats: Stats;
  moves: Moves[];
};

type bakemonType =
  "Normal" | "Fire" | "Water" | "Electric" | "Grass"
  | "Ice" | "Fighting" | "Poison" | "Ground" | "Flying"
  | "Psychic" | "Bug" | "Rock" | "Ghost" | "Dragon"
  | "Dark" | "Steel" | "Fairy";

interface Stats {
  hp: number;
  atk: number;
  def: number;
  speed: number;
  sp_atk: number;
  sp_def: number;
}

interface Moves {
  name: string;
  description: string;
  power: number;
  pp: number;
  priority: number;
}


/**
 * =============================
 *  PREGUNTA 3
 * =============================
 * 
*/

function filterByType(bakemons: Bakemon[], type: bakemonType): Bakemon[] {
  return bakemons.filter(
    (b) => b.type === type || b.secondary_type === type
  );
}

/**
 * =============================
 *  PREGUNTA 4
 * =============================
 */

interface BST {
  bst: number;
}

function addBST(bakemons: Bakemon[]): (Bakemon & BST)[] {
  return bakemons.map((b) => ({ ...b,
    bst: b.stats.hp + b.stats.atk + b.stats.def + b.stats.sp_atk + b.stats.sp_def + b.stats.speed
  }));
}

/**
 * Justificación de tipos faltantes: se retorna un arreglo de Bakemons
 * con la propiedad que se pidió agregar, bst, más las propiedades que 
 * ya tenía Bakemon. Esto se hace con una intersección entre ambas
 * interfaces. 
 */

/**
 * =============================
 *  PREGUNTA 5
 * =============================
 * 
 */

const TypesBakemon: bakemonType[] = [
  "Normal","Fire","Water","Electric","Grass","Ice","Fighting","Poison","Ground","Flying",
  "Psychic","Bug","Rock","Ghost","Dragon","Dark","Steel","Fairy"
];

function findStrongestByType(bakemons: Bakemon[]): Partial<Record<bakemonType, Bakemon & BST>> {
  const strongest: Partial<Record<bakemonType, Bakemon & BST>> = {};
  for (const t of TypesBakemon) {
    const best = addBST(filterByType(bakemons, t))
      .reduce<Bakemon & BST | undefined>((m, b) => (!m || b.bst > m.bst ? b : m), undefined);
    if (best) strongest[t] = best;
  }
  return strongest;
}

/**
 * Justificación de tipos faltantes: uso Record<bakemonType, Bakemon & BST> porque
 * necesito que la llave sea el tipo de bakemon (bakemonType) y el valor el bakemon (con bst).
 * El partial es porque quizas mi colección bakemons no tiene todos los tipos de bokemon existentes.
 */