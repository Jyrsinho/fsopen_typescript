import TextField from "@mui/material/TextField";
import useField from "../../../hooks/useField.ts";
import {EntryFormValues} from "../../../types.ts";
import {Button, Stack} from "@mui/material";
import * as React from "react";

interface EntryFormProps {
    addEntry: (newEntry: EntryFormValues) => void;
}

export function HospitalEntryForm(props: EntryFormProps) {

    const addEntry = props.addEntry;
    const {attributes: dateField, reset: dateFieldReset} = useField('text', 'date');
    const {attributes: description, reset: descriptionReset} = useField('text', 'description');
    const {attributes: specialist, reset: specialistReset} = useField('text', 'specialist');
    const {attributes: diagnosisCodes, reset: diagnosisCodesReset} = useField('text', 'diagnosisCode');
    const {attributes: dischargeDate, reset: dischargeDateReset} = useField('text', 'dischargedate');
    const {attributes: dischargeCriteria, reset: dischargeCriteriaReset} = useField('text', 'dischargeCriteria');


    const resetFields = () => {
        dateFieldReset();
        descriptionReset();
        specialistReset();
        diagnosisCodesReset();
        dischargeDateReset();
        dischargeCriteriaReset();
    };

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        addEntry({
            type: 'Hospital',
            diagnosisCodes: [diagnosisCodes.value],
            specialist: specialist.value,
            description: description.value,
            date: dateField.value,
            discharge: {
                criteria: dischargeCriteria.value,
                date: dischargeDate.value
            }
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
                <TextField {...dischargeDate}/>
                <TextField {...dischargeCriteria} />
                <Button type={'submit'}>add entry</Button>
            </Stack>
        </form>
    );
}