import useField from "../../hooks/useField.ts";
import {SubmitEvent, useRef, useState} from "react";
import {Button, FormControl, InputLabel, MenuItem, Select, Stack, TextField, Typography} from '@mui/material';
import patientService from './../../services/patients.ts';
import Notification from './../Notification.tsx';
import axios, {AxiosError} from "axios";
import {EntryType, HealthCheckRating, Patient} from "../../types.ts";
import {assertNever} from "../../utils.tsx";
import {HospitalEntryForm} from "./HospitalEntryForm.tsx";
import {HealthCheckEntryForm} from "./HealthCheckEntryForm.tsx";
import {OccupationalHealthcareEntryForm} from "./OccupationalHealthcareEntryForm.tsx";

interface EntryFormProps {
    patientID: string;
    editPatient: (patient: Patient) => void;
}

interface entryTypeOptions {
    value: EntryType;
    label: string;
};

const entryTypeSelections: entryTypeOptions[] = [
    {value: "Hospital", label: "Hospital"},
    {value: "HealthCheck", label: "Health Check"},
    {value: "OccupationalHealthcare", label: "Occupational Healthcare"}
];


function EntryForm(props: EntryFormProps) {
    const [selectedEntryType, setSelectedEntryType] = useState<EntryType>("Hospital");

    const patientID = props.patientID;
    const editPatient = props.editPatient;

    const {attributes: dateField, reset: resetDateField} = useField('text', 'dateField',);
    const {attributes: description, reset: resetDescription} = useField('text', 'description');
    const {attributes: specialist, reset: resetSpecialist} = useField('text', 'specialist');
    const {attributes: healthCheckRating, reset: resetHealthCheckRating} = useField('text', 'health check rating');
    const {attributes: diagnosisCodes, reset: resetDiagnosisCodes} = useField('text', 'diagnosis codes');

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

    const resetFields = () => {
        resetSpecialist();
        resetDiagnosisCodes();
        resetHealthCheckRating();
        resetDateField();
        resetDescription();
    };

    function generateEntryForm() {
        switch (selectedEntryType) {
            case "Hospital": return <HospitalEntryForm/>;
            case "HealthCheck": return <HealthCheckEntryForm/>;
            case "OccupationalHealthcare": return <OccupationalHealthcareEntryForm/>;
            default: assertNever(selectedEntryType);
        }
    }


    // TODO: Sä pakotat ton inputin HealthCheckRatingiksi, mitä se ei tietenkään välttämättä ole
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const editedPatient: Patient = await patientService.createEntry({
                date: dateField.value,
                description: description.value,
                diagnosisCodes: [diagnosisCodes.value],
                specialist: specialist.value,
                type: 'HealthCheck',
                healthCheckRating: Number(healthCheckRating.value) as HealthCheckRating,
            }, patientID);
            editPatient(editedPatient);
            console.log(`succesfully added new Entry to patient ${editedPatient.name}`);
            resetFields();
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
            <form onSubmit={handleSubmit}>
                <Notification errors={notification}/>
                <FormControl fullWidth>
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
                </FormControl>
                {generateEntryForm()}
            </form>
        </>
    );

}

export default EntryForm;