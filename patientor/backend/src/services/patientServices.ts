import patientData from './../../data/patients.ts';
import type {NewPatient, NonSensitivePatient, Patient} from "../types.ts";
import { v4 as uuid } from 'uuid';

const getNonSensitivePatients = ():NonSensitivePatient[] => {
    return patientData.map( ({id, name, gender, occupation, dateOfBirth}) => ({
            id,
            name,
                gender,
                occupation,
                dateOfBirth
    }));
};

const getAllPatients = ():Patient[] => {
    return patientData;
};

const getPatient = (id: string) => {
    const patient = patientData.find((patient: Patient): boolean=> patient.id === id );
    console.log('PatientService - getPatient - Patient -', patient);
    console.log(patient);
    console.log(patient);
    return patient;
};

const addPatient = (newPatient: NewPatient): Patient => {
    const id = uuid();
    const addedPatient = {
        ...newPatient,
        entries:[],
        id
    };
    patientData.push(addedPatient);

    return addedPatient;

};

export default {
    getAllPatients,
    getNonSensitivePatients,
    addPatient,
    getPatient
};