import useField from "../../hooks/useField.ts";
import {SubmitEvent} from "react";
import {TextField, Stack} from '@mui/material';

export function EntryForm() {
    const {attributes: dateField, reset: resetDateField} = useField('text', 'dateField',);
    const {attributes: description, reset: resetDescription} = useField('text', 'description');
    const {attributes: specialist, reset: resetSpecialist} = useField('text', 'specialist');
    const {attributes: healthCheckRating, reset: resetHealthCheckRating} = useField('text', 'health check rating');
    const {attributes: diagnosisCodes, reset: resetDiagnosisCodes} = useField('text', 'diagnosis codes');


    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        resetDateField();
        resetDescription();
        resetSpecialist();
        resetHealthCheckRating();
        resetDiagnosisCodes();
    };

    return (
        <form onSubmit={handleSubmit}>
            <legend>New HealthCheck Entry</legend>
            <Stack direction={"column"}>
                <TextField {...dateField}/>
                <TextField {...description}/>
                <TextField {...specialist}/>
                <TextField {...healthCheckRating}/>
                <TextField {...diagnosisCodes}/>
            </Stack>
        </form>
    );
}