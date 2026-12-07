import {Button, Stack, TextField} from "@mui/material";
import useField from "../../../hooks/useField.ts";
import { EntryFormValues } from "../../../types.ts";
import * as React from "react";

interface EntryFormProps {
    addEntry: (newEntry : EntryFormValues) => void;
}

export function OccupationalHealthcareEntryForm(props: EntryFormProps) {
    const addEntry = props.addEntry;
    const {attributes: dateField, reset: dateFieldReset} = useField('text', 'date');
    const {attributes: description, reset: descriptionReset} = useField('text', 'description');
    const {attributes: specialist, reset: specialistReset} = useField('text', 'specialist');
    const {attributes: diagnosisCodes, reset: diagnosisCodesReset} = useField('text', 'diagnosisCode');
    const {attributes: employername, reset: resetEmployername} = useField('text', 'employername');
    const {attributes: startDate, reset: startDateReset} = useField('text', 'startDate');
    const {attributes: endDate, reset: endDateReset} = useField('text', 'endDate');

    const resetFields = () => {
        dateFieldReset();
        descriptionReset();
        specialistReset();
        diagnosisCodesReset();
        resetEmployername();
        startDateReset();
        endDateReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            type: 'OccupationalHealthcare',
            sickLeave: {endDate: endDate.value, startDate: startDate.value},
            diagnosisCodes: [diagnosisCodes.value],
            specialist: specialist.value,
            employerName: employername.value,
            description: description.value,
            date: dateField.value

        });
        resetFields();
    };

    return (
        <form onSubmit={handleSubmit}>
            <legend>New Occupational Healthcare Entry</legend>
            <Stack direction={"column"}>
                <TextField {...dateField}/>
                <TextField {...description}/>
                <TextField {...specialist}/>
                <TextField {...diagnosisCodes}/>
                <TextField {...employername}/>
                <TextField {...startDate}/>
                <TextField {...endDate}/>
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}