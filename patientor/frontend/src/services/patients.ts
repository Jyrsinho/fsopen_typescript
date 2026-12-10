import axios from "axios";
import { EntryFormValues, Patient, PatientFormValues} from "../types";

import {apiBaseUrl} from "../constants";

const getAll = async () => {
  const { data } = await axios.get<Patient[]>(
    `${apiBaseUrl}/patients/all`
  );

  return data;
};

const getNonsensitivePatients = async () => {
    const {data} = await axios.get<Patient[]>(
        `${apiBaseUrl}/patients`,
    );

    return data;
};

const getPatient = async (id: string) => {
    const {data} =await axios.get<Patient>(`${apiBaseUrl}/patients/${id}`);
    return data;
};

const create = async (object: PatientFormValues) => {
  const { data } = await axios.post<Patient>(`${apiBaseUrl}/patients`, object);
  return data;
};

const createEntry = async (object: EntryFormValues, patientID: string): Promise<Patient> => {
    console.log('createEntry service - adding entry', object);
    const {data} = await axios.post<Patient>(`${apiBaseUrl}/patients/${patientID}/entries`, object);
    return data;
};

export default {
  getAll, create, getPatient, createEntry, getNonsensitivePatients
};

