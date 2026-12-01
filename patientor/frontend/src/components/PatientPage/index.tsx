import {Patient} from "../../types.ts";
import {Typography} from "@mui/material";
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
interface PatientPageProps {
    patient: Patient | null | undefined;
}

const PatientPage = ({patient}: PatientPageProps) => {

        if (!patient) {
            return null;
        }

        console.log('patient: ',patient);

        return (
            <div>
                <Typography variant="h2" color="textSecondary">{patient.name}</Typography>
                {patient.gender === "male" ? <MaleIcon/> : <FemaleIcon/>}
                {Object.entries(patient).map(([key, value]) => (
                    <Typography key={key} variant="body2" > {key}: {value}</Typography>
                ))}
            </div>
        );
    }
;

export default PatientPage;