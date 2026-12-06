import { useState } from "react";
import type { CustomerData } from "../../types";
import { addCustomer } from "../../APIs/CustomersApi";
import { Button, Dialog, DialogActions, DialogTitle } from "@mui/material";


type AddCustomerProps = {
    fetchCustomers: () => void;
} 

export default function AddCustomer(props: AddCustomerProps) {
    
    const [customer, setCustomer] = useState<CustomerData>({} as CustomerData);
    const [open, setOpen] =  useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = () => {
        addCustomer(customer)
        .then( () => props.fetchCustomers())
        .catch(err => console.error(err))
        handleClose();
    }

    return(
        <>
            <Button variant="contained" onClick={handleClickOpen}>
                Add Customer
            </Button>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>New Customer</DialogTitle>
                {/* CustomerForm here */}
                <DialogActions>
                    <Button onClick={handleClose}></Button>
                    <Button onClick={handleSubmit}>
                        Save Customer
                    </Button>
                </DialogActions>
            </Dialog>

        </>
    )


}