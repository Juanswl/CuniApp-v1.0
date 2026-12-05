export const CONEJOS_INICIALES = [
  { id: 'R01', nombre: 'Tambor', raza: 'Neozelandés', sexo: 'Macho', fechaNacimiento: '2023-04-10', estado: 'Reproductor' },
  { id: 'R02', nombre: 'Blanquita', raza: 'Neozelandés', sexo: 'Hembra', fechaNacimiento: '2023-05-15', estado: 'Reproductor' },
  { id: 'R03', nombre: 'Copito', raza: 'California', sexo: 'Hembra', fechaNacimiento: '2023-06-01', estado: 'Reproductor' },
  { id: 'R04', nombre: 'Orejas', raza: 'Chinchilla', sexo: 'Macho', fechaNacimiento: '2023-08-20', estado: 'En engorde' },
  { id: 'R05', nombre: 'Pelusa', raza: 'Mariposa', sexo: 'Hembra', fechaNacimiento: '2023-11-02', estado: 'Gazapo' },
];

export const REPRODUCCIONES_INICIALES = [
  {
    id: 'REP-01',
    machoId: 'R01',
    hembraId: 'R02',
    fechaMonta: '2024-03-01',
    fechaNido: '2024-03-28',
    fechaEstimadaParto: '2024-04-01',
    estado: 'Gestante', // 'Gestante' | 'Parida' | 'Fallida'
    vivos: null,
    muertos: null,
    fechaRealParto: null,
  }
];