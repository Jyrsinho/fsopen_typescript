import { type Request, type Response, type NextFunction } from 'express';
import { NewPatientSchema } from '../types/generalTypes.ts';

export const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
    try {
        NewPatientSchema.parse(req.body);
        next();
    } catch (error: unknown) {
        next(error);
    }
};

/*
export const newEntryParser = (req: Request, res: Response, next: NextFunction) => {

}

 */