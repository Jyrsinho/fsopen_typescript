import {HealthCheckEntry, HealthCheckRating} from "../../../types.ts";
import {EntryBaseInfo} from "./EntryBaseInfo.tsx";
import FavoriteIcon from '@mui/icons-material/Favorite';
import {assertNever} from "../../../utils.tsx";
import MedicationIcon from '@mui/icons-material/Medication';


export function HealthCheckEntryInfo({entry}: { entry: HealthCheckEntry }) {

    const getHeartColor = (healtCheckRating: HealthCheckRating) => {
        switch (healtCheckRating) {
            case HealthCheckRating.Healthy:
                return 'green';
            case HealthCheckRating.LowRisk:
                return 'yellow';
            case HealthCheckRating.HighRisk:
                return 'orange';
            case HealthCheckRating.CriticalRisk:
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