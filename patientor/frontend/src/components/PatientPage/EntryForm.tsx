import useField from "../../hooks/useField.ts";
import {SubmitEvent, useRef, useState} from "react";
import {TextField, Stack, Button} from '@mui/material';
import patientService from './../../services/patients.ts';
import Notification from './../Notification.tsx';
import axios, { AxiosError} from "axios";
import { HealthCheckRating, Patient} from "../../types.ts";

interface EntryFormProps {
    patientID: string;
    editPatient: (patient: Patient) => void;
}

function EntryForm(props: EntryFormProps) {

    const patientID = props.patientID;
    const editPatient = props.editPatient;

    console.log('EntryForm patientID- ', patientID);

    const {attributes: dateField, reset: resetDateField} = useField('text', 'dateField',);
    const {attributes: description, reset: resetDescription} = useField('text', 'description');
    const {attributes: specialist, reset: resetSpecialist} = useField('text', 'specialist');
    const {attributes: healthCheckRating, reset: resetHealthCheckRating} = useField('text', 'health check rating');
    const {attributes: diagnosisCodes, reset: resetDiagnosisCodes} = useField('text', 'diagnosis codes');

    const [notification, setNotification] = useState<AxiosError[] >([]);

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


    // TODO: Sä pakotat ton inputin HealthCheckRatingiksi, mitä se ei tietenkään välttämättä ole
    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const editedPatient : Patient = await patientService.createEntry({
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
            <form onSubmit={handleSubmit}>
                <Notification errors={notification}/>
                <legend>New HealthCheck Entry</legend>
                <Stack direction={"column"}>
                    <TextField {...dateField}/>
                    <TextField {...description}/>
                    <TextField {...specialist}/>
                    <TextField {...healthCheckRating}/>
                    <TextField {...diagnosisCodes}/>
                    <Button type={'submit'}>add entry</Button>
                </Stack>
            </form>
        </>
    );

}

export default EntryForm;