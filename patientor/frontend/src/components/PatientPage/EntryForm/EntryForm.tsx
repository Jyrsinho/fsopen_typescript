import { useRef, useState} from "react";
import {InputLabel, MenuItem, Select, Typography} from '@mui/material';
import patientService from '../../../services/patients.ts';
import Notification from '../../Notification.tsx';
import axios, {AxiosError} from "axios";
import {Diagnosis, EntryFormValues, EntryType, Patient} from "../../../types.ts";
import {assertNever} from "../../../utils.tsx";
import {HospitalEntryForm} from "./HospitalEntryForm.tsx";
import {HealthCheckEntryForm} from "./HealthCheckEntryForm.tsx";
import {OccupationalHealthcareEntryForm} from "./OccupationalHealthcareEntryForm.tsx";

interface EntryFormProps {
    patientID: string;
    editPatient: (patient: Patient) => void;
    diagnosis: Diagnosis[];
}

interface entryTypeOptions {
    value: EntryType;
    label: string;
}

const entryTypeSelections: entryTypeOptions[] = [
    {value: "Hospital", label: "Hospital"},
    {value: "HealthCheck", label: "Health Check"},
    {value: "OccupationalHealthcare", label: "Occupational Healthcare"}
];


function EntryForm(props: EntryFormProps) {
    const [selectedEntryType, setSelectedEntryType] = useState<EntryType>("Hospital");

    const patientID = props.patientID;
    const editPatient = props.editPatient;

    const [notification, setNotification] = useState<AxiosError[]>([]);

    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const alert = (errors: AxiosError[]) => {
        if (timeoutRef.current !== null) {
            clearTimeout(timeoutRef.current);
        }

        setNotification(errors);

        timeoutRef.current = setTimeout(() => {
            setNotification([]);
            timeoutRef.current = null;
        }, 5000);
    };

    function generateEntryForm() {
        switch (selectedEntryType) {
            case "Hospital": return <HospitalEntryForm addEntry={addEntry}/>;
            case "HealthCheck": return <HealthCheckEntryForm addEntry={addEntry}/>;
            case "OccupationalHealthcare": return <OccupationalHealthcareEntryForm addEntry={addEntry}/>;
            default: assertNever(selectedEntryType);
        }
    }

    const addEntry = async (newEntry: EntryFormValues) => {
        try {
            const editedPatient: Patient = await patientService.createEntry(newEntry, patientID);
            editPatient(editedPatient);
            console.log(`succesfully added new Entry to patient ${editedPatient.name}`);
        } catch (error) {
            console.log(error);
            if (axios.isAxiosError(error)) {
                console.log('Oli Axios Error');
                alert(error.response?.data.error);
            }
        }
    };


    return (
        <>
            <Typography variant={'h4'} margin={1}>new entry: </Typography>
                <Notification errors={notification}/>
                    <InputLabel id="entryType-select-label">Entry type</InputLabel>
                    <Select
                        labelId="entryType-select-label"
                        id="entryType-select"
                        value={selectedEntryType}
                        label="Age"
                        onChange={(e) => setSelectedEntryType(e.target.value) }
                    >
                        {entryTypeSelections.map(selection => {
                            return (
                                <MenuItem value={selection.value}> {selection.label}</MenuItem>
                            );
                        })}
                    </Select>
                {generateEntryForm()}
        </>
    );

}

export default EntryForm;