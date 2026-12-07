import {Button, Stack, TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";
import { EntryFormValues, HealthCheckRating} from "../../../types.ts";
import * as React from "react";
import {useCommonEntryFields} from "../../../hooks/useCommonEntryFields.ts";
import {CommonEntryFields} from "./CommonEntryFields.tsx";

interface HealthCheckEntryFormProps {
    addEntry: (newEntry : EntryFormValues) => void;
}

export function HealthCheckEntryForm(props: HealthCheckEntryFormProps) {
    const addEntry= props.addEntry;
    const {date, description, specialist, diagnosisCodes, resetFields: resetCommonFields} = useCommonEntryFields();
    const {attributes: healthCheckRating, reset: healthCheckRatingReset} = useField('text','healthCheckRating');

    const resetFields = () => {
        resetCommonFields();
        healthCheckRatingReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            diagnosisCodes: [diagnosisCodes.attributes.value],
            healthCheckRating: Number(healthCheckRating.value)as HealthCheckRating,
            type: 'HealthCheck',
                description: description.attributes.value,
                date: date.attributes.value,
                specialist: specialist.attributes.value
            }
        );
        resetFields();
    };

    return (
        <form onSubmit={handleSubmit}>
            <legend>New HealthCheck Entry</legend>
            <Stack direction={"column"}>
                <CommonEntryFields date={date} description={description} specialist={specialist} diagnosisCodes={diagnosisCodes}/>
                <TextField {...healthCheckRating}/>
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}