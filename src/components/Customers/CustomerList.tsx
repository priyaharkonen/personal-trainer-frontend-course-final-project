import { useState, useEffect } from "react";
import type { CustomerData } from "../../types";
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from "@mui/x-data-grid";
import { getCustomers } from "../../APIs/CustomersApi";

function CustomerList() {
    const [customers, setCustomers] = useState<CustomerData[] | null>();
    
    const columns: GridColDef[] = [
        { field: 'firstname', headerName: 'First Name', flex: 1},
        { field: 'lastname', headerName: 'Last Name', flex: 1},
        { field: 'streetaddress', headerName: 'Street Address'},
        { field: 'postcode', headerName: 'Postal Code'},
        { field: 'city', headerName: 'City'},
        { field: 'email', headerName: 'Email'},
        { field: 'phone', headerName: 'Phone number'},
            { 
                field: '_links.customer.href',
                headerName: 'Information'
            },
            {
                field: '_links.trainings.href',
                headerName: 'Trainings'
            }
    ]

    const fetchCustomers = () => {
        getCustomers()
        .then(data => setCustomers(data._embedded.customers))
        .catch(err => console.error(err))
    }

    useEffect( () => {
        fetchCustomers();
    }, []);

    return(
        <>
        <div style={ {width: '90%', height: 500, marginTop: 10}}>
            <DataGrid
                rows={customers || []}
                columns={columns}
                autoPageSize
                getRowId={ row => row._links.self.href}
            />
        </div>
        </>
    )
}

export default CustomerList;