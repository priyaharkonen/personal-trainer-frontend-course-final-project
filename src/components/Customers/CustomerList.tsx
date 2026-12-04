import { useState, useEffect } from "react";
import type { CustomerData } from "../../types";
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from "@mui/x-data-grid";
import { getCustomers } from "../../APIs/CustomersApi";

function CustomerList() {
    const [customers, setCustomers] = useState<CustomerData[] | null>();
    
    const columns: GridColDef[] = [
        { field: 'firstname', headerName: 'First Name', flex: 1, minWidth: 120},
        { field: 'lastname', headerName: 'Last Name', flex: 1, minWidth: 120},
        { field: 'streetaddress', headerName: 'Street', flex:1, minWidth: 170},
        { field: 'postcode', headerName: 'Postal Code', flex:1, width: 120},
        { field: 'city', headerName: 'City', flex: 1,  minWidth: 110},
        { field: 'email', headerName: 'Email', width: 180},
        { field: 'phone', headerName: 'Phone', width: 140},
        { 
            field: '_links.customer.href',
            headerName: ' ',
            width: 70
            /* This will later contain link to view and update customer details */
        },
        {
            field: '_links.trainings.href',
            headerName: '',
            width: 70
            /* This will later contain a link to view and browse through customer's trainings */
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
        <div style={ {width: '100%', height: 500, marginTop: 10}}>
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