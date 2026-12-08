import { useEffect, useState } from "react";
import type { CustomerData, TrainingData } from "../../types";
import { addTraining } from "../../APIs/TrainingsApi";
import { Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import TrainingForm from "./TrainingForm";
import CustomerForm from "../Customers/CustomerForm";
import { getCustomers } from "../../APIs/CustomersApi";
import { data } from "react-router";

type AddTrainingProps = {
    fetchTrainings: () => void;
}

export default function AddTraining(props: AddTrainingProps) {

    const [training, setTraining] = useState<TrainingData>({} as TrainingData);
    const [customers, setCustomers] = useState<CustomerData[]>([]);
    const [open, setOpen] = useState(false);

   /* Fetching Customer data for Trainings */
    const fetchCustomers = () => {
        getCustomers()
        .then(data => setCustomers(data._embedded.customers))
        .catch(err => console.error(err))
    }

    useEffect( () => {
        fetchCustomers();
    }, []);

    /* ------------------------------------ */

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = () => {
        addTraining(training)
        .then( () => props.fetchTrainings())
        .catch(err => console.error(err))
        handleClose();
    }

    return(
        <>
            <Button variant="contained" onClick={handleClickOpen}>
                Add Training
            </Button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle sx={ {color: "black"}}>New Training</DialogTitle>
                <TrainingForm training={training} setTraining={setTraining} customers={customers} />
                <DialogActions>
                    <Button onClick={handleClose}></Button>
                    <Button onClick={handleSubmit}>Save Training</Button>
                </DialogActions>
            </Dialog>
        </>
    )
}