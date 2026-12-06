import { useState } from "react";
import type { CustomerData } from "../../types";
import { addCustomer } from "../../APIs/CustomersApi";


type AddCustomerProps = {
    fetchCustomers: () => void;
} 

export default function AddCustomer(props: AddCustomerProps) {
    
    const [customer, setCustomer] = useState<CustomerData>({} as CustomerData);
    const [open, setOpen] =  useState(false);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = () => {
        addCustomer(customer)
    }


}