import {Diagnosis, Patient} from "../../types.ts";
import {Typography} from "@mui/material";
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';


interface PatientPageProps {
    patient: Patient | null | undefined;
    diagnoses: Diagnosis[]
}

const PatientPage = ({patient, diagnoses}: PatientPageProps) => {

    const findDiagnosisCodeDescription= (code: string): string  => {
        const diagnosis = diagnoses.find((diag) => diag.code === code);
        if (!diagnosis ) {
            return 'unknow name';
        }
        return diagnosis?.name;
    };

        if (!patient) {
            return null;
        }

        const {entries, ...patientWithoutEntries} = patient;

        return (
            <div>
                <Typography variant="h2" color="textSecondary">{patient.name}</Typography>
                {patient.gender === "male" ? <MaleIcon/> : <FemaleIcon/>}
                {Object.entries(patientWithoutEntries).map(([key, value]) => (
                    <Typography key={key} variant="body2"> {key}: {value}</Typography>
                ))}
                <h3>entries:</h3>
                {entries.map((entry) => (
                    <div key={entry.id}>
                        <p>{entry.date}: {entry.description}</p>
                        {entry.diagnosisCodes?.map((diagnosisCode) => (
                            <ul key={diagnosisCode}>
                                <li>{diagnosisCode} {findDiagnosisCodeDescription(diagnosisCode)}</li>
                            </ul>
                        ))}
                    </div>
                ))}
            </div>
        );
    }
;

export default PatientPage;