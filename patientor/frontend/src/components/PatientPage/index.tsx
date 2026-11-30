import {useParams} from "react-router";
import {useEffect, useState} from "react";
import patientService from './../../services/patients.ts';
import {Patient} from "../../types.ts";

const PatientPage = () => {
        const [patient, setPatient] = useState<Patient | null>(null);
        console.log('PatientPage rendered');
        const params = useParams();
        console.log('params', params);
        const patientID: string = String(params.patient);

        useEffect(() => {
                const getPatient = async () => {
                    const patient = await patientService.getPatient(patientID);
                    if (!patient) {
                        console.log('ei löytynyt backendistä - laitetaan null');
                        setPatient(null);
                    }
                    else {
                        console.log('löytyi backenistä' , patient);
                        setPatient(patient);
                    }
                };

                void getPatient();

            }, [patientID]
        );


        if (!patient) {
            return null;
        }

        return (
            <div>
                <h2>{patient.name}</h2>
                {Object.entries(patient).map(([key, value]) => (
                    <div key={key}>{key} : {value}</div>
                ))}
            </div>
        );
    }
;

export default PatientPage;