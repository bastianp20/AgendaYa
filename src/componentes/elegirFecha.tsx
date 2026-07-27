// aquí estamos importando los componentes necesarios para el selector de fecha. como lo son el localizer provider y el adaptador de dayjs
// que es una biblioteca de manejo de fechas en javascript 
import {LocalizationProvider} from "@mui/x-date-pickers/LocalizationProvider"; 
import {AdapterDayjs} from "@mui/x-date-pickers/AdapterDayjs"; 
import {DatePicker} from "@mui/x-date-pickers/DatePicker"; // importamos el calendario. 
import {Dayjs} from "dayjs"; 


type Props = {
    value : Dayjs | null; // el valor del selector de fecha puede ser un objeto o bien puede ser nulo. 
    onChange :(newValue : Dayjs | null) => void; // esto recibe una nueva fecha o un valor nulo. 
};

// aquí estamos creando el componente de elegir fecha y estamos recibiendo value y onchange desde props. 
export default function ElegirFecha({value, onChange} : Props) {
    return(
        // localization provides está envolviendo el date picker y le pasa el adaptador de fechas. 
        // finalmente datepicker es lo que ve el usuario como calendario. 
        <LocalizationProvider dateAdapter={AdapterDayjs}> 
            <DatePicker label = " Elige una Fecha " value = {value} onChange = {onChange} slotProps={{textField: {fullWidth: true}}}></DatePicker>
            </LocalizationProvider>
    );
}