import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getGrupos, getLider } from '../api/grupos';

export default function Grupos() {
  const [grupos, setGrupos] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getGrupos();
      // Para cada grupo obtenemos el líder actual
      const gruposConLider = await Promise.all(
        data.map(async (g) => {
          const lider = await getLider(g.id_grupo);
          return { ...g, lider: lider?.nombres ? lider : { nombres: '-', apellidos: '-' } };
        })
      );
      setGrupos(gruposConLider);
    }
    fetchData();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Grupos Formativos</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Ficha</th>
            <th>Programa</th>
            <th>Instructor Líder</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {grupos.map((g) => (
            <tr key={g.id_grupo}>
              <td>{g.numero_ficha}</td>
              <td>{g.programa}</td>
              <td>{g.lider.nombres} {g.lider.apellidos}</td>
              <td>
                <Link to={`/grupos/${g.id_grupo}/asignar-lider`}>Asignar Líder</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
