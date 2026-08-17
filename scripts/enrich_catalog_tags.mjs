import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const catalogPath = join(root, 'data', 'exercises.json');
const catalog = JSON.parse(await readFile(catalogPath, 'utf8'));

const homeEquipment = new Set([
  'Peso corporal',
  'Faixa elástica',
  'Faixa de resistência',
  'Halter',
  'Kettlebell',
  'Corda',
  'Rolo',
  'Bola medicinal',
  'Bola suíça',
  'Roda abdominal',
]);

// Seleção conservadora: são movimentos iniciantes, estáveis e de baixo
// impacto que podem ser adaptados. A tag ajuda a busca; não é prescrição nem
// afirma que o exercício é adequado para toda pessoa daquele grupo.
const adaptablePattern =
  /seated .*stretch|standing .*stretch|chair .*stretch|stretch.*wall|neck .*stretch|triceps stretch|rear deltoid stretch|upper back stretch|chest .*stretch|push-up \(wall\)|march sit \(wall\)/i;
const contraindicationPattern =
  /jump|jog|run|burpee|lunge|squat|pistol|handstand|headstand|muscle-up|kip|box|step up|all fours|prone|lying|kneeling|exercise ball|rope|behind head/i;

function enrich(exercise) {
  const tags = new Set(Array.isArray(exercise.tags) ? exercise.tags : []);
  for (const generatedTag of [
    'casa',
    'sem_equipamento',
    'idosos',
    'obesos',
  ]) {
    tags.delete(generatedTag);
  }
  const equipment = exercise.equipment ?? '';
  const names = `${exercise.namePtBr ?? ''} ${exercise.nameEn ?? ''}`;
  const beginner = exercise.difficulty === 'iniciante';

  if (equipment === 'Peso corporal') tags.add('sem_equipamento');
  if (homeEquipment.has(equipment)) tags.add('casa');

  if (
    beginner &&
    equipment === 'Peso corporal' &&
    adaptablePattern.test(names) &&
    !contraindicationPattern.test(names)
  ) {
    tags.add('idosos');
    tags.add('obesos');
  }

  exercise.tags = [...tags].sort();
  return exercise;
}

catalog.exercises = catalog.exercises.map(enrich);
catalog.datasetVersion = '1.2.0';
for (const exercise of catalog.exercises) exercise.datasetVersion = '1.2.0';
catalog.generatedAt = new Date().toISOString();
await writeFile(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);

for (const exercise of catalog.exercises) {
  const path = join(root, 'data', 'exercises', `${exercise.id}.json`);
  await writeFile(path, `${JSON.stringify(exercise, null, 2)}\n`);
}

const counts = Object.fromEntries(
  ['casa', 'sem_equipamento', 'idosos', 'obesos'].map((tag) => [
    tag,
    catalog.exercises.filter((exercise) => exercise.tags.includes(tag)).length,
  ]),
);
console.log(JSON.stringify({ total: catalog.exercises.length, tags: counts }, null, 2));
