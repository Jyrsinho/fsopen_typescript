import axios from "axios";
import type {DiaryEntry, NewDiaryEntry} from "../../../backend/src/types.ts";

const baseURL = '/api/diaries'

const getAll = async () => {
    const response = await axios
        .get<DiaryEntry[]>(baseURL);
    return response.data;
}

const addDiaryEntry = async (object: NewDiaryEntry): Promise<DiaryEntry> => {
    console.log('newDiaryEntry', object)
    const response = await axios
        .post<DiaryEntry>(baseURL, object);
    return response.data;
}


export default {
    getAll,
    addDiaryEntry
}