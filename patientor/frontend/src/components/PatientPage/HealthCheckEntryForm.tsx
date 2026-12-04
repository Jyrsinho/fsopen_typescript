import {Button, Stack, TextField} from "@mui/material";

export function HealthCheckEntryForm() {
    return (
        <legend>New HealthCheck Entry</legend>
    <Stack direction={"column"}>
        <TextField {...dateField}/>
        <TextField {...description}/>
        <TextField {...specialist}/>
        <TextField {...healthCheckRating}/>
        <TextField {...diagnosisCodes}/>
        <Button type={'submit'}>add entry</Button>
    </Stack>
)
}