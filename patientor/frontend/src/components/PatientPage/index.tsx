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

       const { entries, ...patientWithoutEntries } = patient;

        return (
            <div>
                <Typography variant="h2" color="textSecondary">{patient.name}</Typography>
                {patient.gender === "male" ? <MaleIcon/> : <FemaleIcon/>}
                {Object.entries(patientWithoutEntries).map(([key, value]) => (
                    <Typography key={key} variant="body2" > {key}: {value}</Typography>
                ))}
                <h3>entries:</h3>
                {entries.map((entry) => (
                    <div key={entry.id}>
                        <p>{entry.date}: {entry.description}</p>
                        {entry.diagnosisCodes?.map((diagnosisCode) => (
                            <ul key={diagnosisCode}>
                                <li>{diagnosisCode}</li>
                            </ul>
                        ))}
                    </div>
                ))}
            </div>
        );
    }
;

export default PatientPage;