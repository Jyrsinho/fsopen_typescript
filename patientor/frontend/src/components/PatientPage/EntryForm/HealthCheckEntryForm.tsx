import {Button, Stack, TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";
import { EntryFormValues, HealthCheckRating} from "../../../types.ts";
import * as React from "react";

interface HealthCheckEntryFormProps {
    addEntry: (newEntry : EntryFormValues) => void;
}

export function HealthCheckEntryForm(props: HealthCheckEntryFormProps) {
    const addEntry= props.addEntry;
    const {attributes: dateField, reset: dateFieldReset} =  useField('text','date');
    const {attributes: description, reset: descriptionReset} =  useField('text','description');
    const {attributes: specialist, reset: specialistReset} =  useField('text','specialist');
    const {attributes: healthCheckRating, reset: healthCheckRatingReset} = useField('text','healthCheckRating');
    const {attributes: diagnosisCodes, reset: diagnosisCodesReset } = useField('text','diagnosisCode');

    const resetFields = () => {
        dateFieldReset();
        descriptionReset();
        specialistReset();
        healthCheckRatingReset();
        diagnosisCodesReset();
        employerReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            diagnosisCodes: [diagnosisCodes.value],
            healthCheckRating: Number(healthCheckRating.value)as HealthCheckRating,
            type: 'HealthCheck',
                description: description.value,
                date: dateField.value,
                specialist: specialist.value
            }
        );
        resetFields();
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
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}