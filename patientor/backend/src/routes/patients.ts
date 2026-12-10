import express,  {type Request, type Response} from "express";
import patientService from "../services/patientService.ts";
import type {NewPatient } from "../types/generalTypes.ts";
import {newPatientParser} from "../middleware/newPatientParser.ts";
import {errorMiddleware} from "../middleware/errorMiddleware.ts";
import type {Entry} from "../types/entryTypes.ts";
import {newEntryParser} from "../middleware/newEntryParser.ts";

const router = express.Router();

router.get('/', (_req, res) => {
    const data = patientService.getNonSensitivePatients();
    res.send(  data );
} );

router.get('/all', (_req, res) => {
    const data = patientService.getAllPatients();
    res.send(  data );
});

router.get('/:id', (req: Request, res: Response) => {
    const patient = patientService.getPatient(String(req.params.id));
    if(!patient) {
        res.status(404).send({error: "No patient found"});
    }
    res.send( patient );
});

router.post('/', newPatientParser,  (req : Request<unknown, unknown, NewPatient>, res: Response) => {
    const addedPatient : NewPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
});

router.post('/:id/entries', newEntryParser, (req: Request<{id: string}, unknown, Entry>, res: Response) => {
    const patientWithNewEntry = patientService.addEntry(req.body, String(req.params.id));
    if (!patientWithNewEntry) {
        res.status(404).send({error: "No patient found"});
    }
    res.json(patientWithNewEntry);
});

router.use(errorMiddleware);

export default router;