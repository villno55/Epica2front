const BASE_URL = 'http://localhost:3000/api/grupos';

export async function getGrupos() {
  const res = await fetch(`${BASE_URL}`);
  return res.json();
}

export async function getInstructores(grupoId) {
  const res = await fetch(`${BASE_URL}/instructores/${grupoId}`);
  return res.json();
}

export async function getLider(grupoId) {
  const res = await fetch(`${BASE_URL}/lider/${grupoId}`);
  return res.json();
}

export async function asignarLider(grupoId, instructorId) {
  const res = await fetch(`${BASE_URL}/asignar-lider`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idGrupo: grupoId, idInstructor: instructorId }),
  });
  return res.json();
}
