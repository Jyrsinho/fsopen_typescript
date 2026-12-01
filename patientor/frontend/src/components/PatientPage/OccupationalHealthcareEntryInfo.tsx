import {OccupationalHealthcareEntry} from "../../types.ts";
import WorkIcon from '@mui/icons-material/Work';
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";

interface OccupationalHealthcareEntryInfoProps {
    entry: OccupationalHealthcareEntry;
}

export function OccupationalHealthcareEntryInfo(props: OccupationalHealthcareEntryInfoProps) {
    return (
        <EntryBaseInfo entry={props.entry}>
            <div>
                <p>{props.entry.date}</p>
                <WorkIcon/>
            </div>
            <p>{props.entry.employerName}</p>
            {props.entry.sickLeave &&
                <>
                    <p>sick leave start date: {props.entry.sickLeave?.startDate}</p>
                    <p>sick leave end date: {props.entry.sickLeave?.endDate}</p>
                </>}
        </EntryBaseInfo>
    );
}