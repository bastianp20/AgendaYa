import { useState } from 'react'
// este es un material visual de MUI que usaremos en el calendario. 
import {Container, Typography} from "@mui/material"; 
// aquí importaremos dayjs para trabajar con las fechas y el componente Dayjs para typescript
import dayjs, {Dayjs} from "dayjs"; 
import './App.css'
import ElegirFecha from './componentes/elegirFecha';

function App() {
  const [fecha, setFecha] = useState<Dayjs | null>(dayjs()); 

  return (
    <Container>
      <Typography variant="h4" component="h1" gutterBottom>
        Bienvenido a AgendaYa
      </Typography>
      <ElegirFecha value={fecha} onChange={(newValue) => setFecha(newValue)}/>
    </Container>
  )
}

export default App
