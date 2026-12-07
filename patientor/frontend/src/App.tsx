import {useState, useEffect, useContext} from "react";
import axios from "axios";
import {Route, Link, Routes, useMatch} from "react-router-dom";
import {Button, Divider, Container, Typography} from '@mui/material';

import {apiBaseUrl} from "./constants";
import {Diagnosis,  Patient} from "./types";

import patientService from "./services/patients";
import diagnosisService from "./services/diagnosis";
import PatientListPage from "./components/PatientListPage";
import PatientPage from "./components/PatientPage";

const App = () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const {diagnoses, setDiagnoses} = useContext<Diagnosis>();

    console.log('Rendered App');

    useEffect(() => {
        void axios.get<void>(`${apiBaseUrl}/ping`);

        const fetchPatientList = async () => {
            const patients = await patientService.getAll();
            setPatients(patients);
        };
        void fetchPatientList();
    }, []);

    useEffect(() => {
        const fetchDiagnosis = async () => {
            const diagnosis: Diagnosis[] = await diagnosisService.getAll();
            setDiagnoses(diagnosis);
        };
        void fetchDiagnosis();
    }, []);

    const match = useMatch('/patients/:id');

    const patient = match
        ? patients.find(patient => patient.id === match.params.id)
        : null;


    const editPatient= (editedPatient: Patient ) => {
        const newPatients= patients.map(patient => {
            return patient.id === editedPatient.id ? editedPatient : patient;
        });
        setPatients(newPatients);
    };

    return (
        <div className="App">
            <Container>
                <Typography variant="h3" sx={{marginBottom: "0.5em"}}>
                    Patientor
                </Typography>
                <Button component={Link} to="/" variant="contained" color="primary">
                    Home
                </Button>
                <Divider sx={{marginY: 2}}/>
                <Routes>
                    <Route path="/" element={<PatientListPage patients={patients} setPatients={setPatients}/>}/>
                    <Route path="/patients/:patient"
                           element={<PatientPage editPatient={editPatient}
                                                 diagnoses={diagnoses}
                                                 patient={patient}/>}/>
                </Routes>
            </Container>
        </div>
    );
};

export default App;
