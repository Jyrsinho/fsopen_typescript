import {Patient} from "../../types.ts";

interface PatientPageProps {
    patient: Patient | null | undefined;
}

const PatientPage = ({patient}: PatientPageProps) => {

        if (!patient) {
            return null;
        }

        return (
            <div>
                <h2>{patient.name}</h2>
                {Object.entries(patient).map(([key, value]) => (
                    <div key={key}>{key} : {value}</div>
                ))}
            </div>
        );
    }
;

export default PatientPage;