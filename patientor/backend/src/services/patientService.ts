import patientData from './../../data/patients.ts';
import type {NewPatient, NonSensitivePatient, Patient} from "../types/generalTypes.ts";
import {v4 as uuid} from 'uuid';
import type {Entry} from "../types/entryTypes.ts";

const getNonSensitivePatients = (): NonSensitivePatient[] => {
    return patientData.map(({id, name, gender, occupation, dateOfBirth, entries }) => ({
        id,
        name,
        gender,
        occupation,
        dateOfBirth,
        entries,
    }));
};

const getAllPatients = (): Patient[] => {
    return patientData;
};

const getPatient = (id: string) => {
    return patientData.find((patient: Patient): boolean => patient.id === id);
};

const addPatient = (newPatient: NewPatient): Patient => {
    const id = uuid();
    const addedPatient = {
        ...newPatient,
        entries: [],
        id
    };
    patientData.push(addedPatient);

    return addedPatient;
};

const addEntry = (newEntry: Entry, patientID: string): Patient | undefined => {
    const patient = patientData.find((patient: Patient) => patient.id === patientID);
    if (!patient) {
        return undefined;
    }

    const newEntryWithID = {
        ...newEntry,
        id: uuid()
    };

    patient.entries = patient.entries.concat(newEntryWithID);
    return patient;
};

export default {
    getAllPatients,
    getNonSensitivePatients,
    addPatient,
    getPatient,
    addEntry
};