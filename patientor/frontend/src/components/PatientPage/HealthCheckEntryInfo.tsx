import {HealthCheckEntry} from "../../types.ts";
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";
import FavoriteIcon from '@mui/icons-material/Favorite';
import {assertNever} from "../../utils.tsx";
import MedicationIcon from '@mui/icons-material/Medication';


export function HealthCheckEntryInfo({entry}: { entry: HealthCheckEntry }) {

    const getHeartColor = (healtCheckRating: number) => {
        switch (healtCheckRating) {
            case 0:
                return 'green';
            case 1:
                return 'orange';
            case 2:
                return 'red';
            default:
                assertNever(healtCheckRating);
        }
    };

    const heartColor = getHeartColor(entry.healthCheckRating);


    return (
        <EntryBaseInfo entry={entry}>
            <MedicationIcon/>
            <FavoriteIcon sx={{color: heartColor}}/>
        </EntryBaseInfo>
    );
}