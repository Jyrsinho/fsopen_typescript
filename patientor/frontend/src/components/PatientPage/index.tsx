import { Entry, Patient,} from "../../types.ts";
import {Typography} from "@mui/material";
import MaleIcon from '@mui/icons-material/Male';
import FemaleIcon from '@mui/icons-material/Female';
import {HealthCheckEntryInfo} from "./EntryInfo/HealthCheckEntryInfo.tsx";
import {HospitalCheckEntryInfo} from "./EntryInfo/HospitalCheckEntryInfo.tsx";
import {OccupationalHealthcareEntryInfo} from "./EntryInfo/OccupationalHealthcareEntryInfo.tsx";
import {assertNever} from "../../utils.tsx";
import EntryForm from "./EntryForm/EntryForm.tsx";
import Togglable from "../Togglable.tsx";

interface PatientPageProps {
    patient: Patient | null | undefined;
    editPatient: (patient: Patient) => void;
}

const PatientPage = ({patient,  editPatient}: PatientPageProps) => {

        const entryDetails = (entry: Entry) => {
            switch (entry.type) {
                case "HealthCheck":
                    return <HealthCheckEntryInfo entry={entry} key={entry.id}/>;
                case "Hospital":
                    return <HospitalCheckEntryInfo entry={entry} key={entry.id}/>;
                case "OccupationalHealthcare":
                    return <OccupationalHealthcareEntryInfo entry={entry} key={entry.id}/>;
                default:
                    return assertNever(entry);
            }
        };

        if (!patient) {
            return null;
        }

        const {entries, gender, ...patientWithoutEntries} = patient;

        return (
            <div>
                <Typography variant="h2" color="textSecondary">{patient.name}</Typography>
                {gender === "male" ? <MaleIcon/> : <FemaleIcon/>}
                {Object.entries(patientWithoutEntries).map(([key, value]) => (
                    <Typography key={key} variant="body2"> {key}: {value}</Typography>
                ))}
                <Togglable buttonLabel={'Add New Entry'}>
                    <EntryForm patientID={patient.id} editPatient={editPatient}/>
                </Togglable>
                <Typography variant={'h3'}>entries:</Typography>
                {entries.map((entry) => (entryDetails(entry)))}
            </div>
        );
    }
;

export default PatientPage;