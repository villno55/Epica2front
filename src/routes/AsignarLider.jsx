import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getInstructores, asignarLider, getLider } from '../api/grupos';

export default function AsignarLider() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [instructores, setInstructores] = useState([]);
  const [seleccionado, setSeleccionado] = useState('');
  const [liderActual, setLiderActual] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const inst = await getInstructores(id);
      setInstructores(inst);
      const lider = await getLider(id);
      setLiderActual(lider);
    }
    fetchData();
  }, [id]);

  const handleAsignar = async () => {
    const res = await asignarLider(id, seleccionado);
    alert(res.mensaje || res.error);
    navigate('/grupos');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Asignar Instructor Líder</h2>
      <p><strong>Líder actual:</strong> {liderActual?.nombres} {liderActual?.apellidos}</p>
      <select value={seleccionado} onChange={e => setSeleccionado(e.target.value)}>
        <option value="">Seleccione instructor</option>
        {instructores.map(inst => (
          <option key={inst.id_instructor} value={inst.id_instructor}>
            {inst.nombres} {inst.apellidos}
          </option>
        ))}
      </select>
      <button onClick={handleAsignar} style={{ marginLeft: '10px' }}>Asignar</button>
    </div>
  );
}
