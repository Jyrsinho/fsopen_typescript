import {HospitalEntry} from "../../../types.ts";
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

export function HospitalCheckEntryInfo({entry}: { entry: HospitalEntry }) {
    return (
        <EntryBaseInfo entry={entry}>
            <LocalHospitalIcon></LocalHospitalIcon>
            {entry.discharge &&
                <>
                    <p>discharge date: {entry.discharge.date}</p>
                    <p>discharge criteria: {entry.discharge.criteria}</p>
                </>}
        </EntryBaseInfo>
    );
}