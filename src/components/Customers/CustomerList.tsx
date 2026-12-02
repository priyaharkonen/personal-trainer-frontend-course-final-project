import { useState, useEffect } from "react";
import type { CustomerData } from "../../types";
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from "@mui/x-data-grid";
import { getCustomers } from "../../APIs/CustomersApi";

/** SOURCES
 * 
 * Column Gouping (lines 50-72): https://mui.com/x/react-data-grid/column-groups/
 */

function CustomerList() {
    const [customers, setCustomers] = useState<CustomerData[] | null>();
    
    const columns: GridColDef[] = [
        { field: 'firstname', headerName: 'First Name', flex: 1, minWidth: 120},
        { field: 'lastname', headerName: 'Last Name', flex: 1, minWidth: 120},
        { field: 'streetaddress', headerName: 'Street', minWidth: 170},
        { field: 'postcode', headerName: 'Postal Code', width: 120},
        { field: 'city', headerName: 'City', minWidth: 110},
        { field: 'email', headerName: 'Email', width: 180},
        { field: 'phone', headerName: 'Phone', width: 140},
        { 
            field: '_links.customer.href',
            headerName: 'Customer Details',
            width: 130
        },
        {
            field: '_links.trainings.href',
            headerName: 'Trainings',
            width: 110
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
                /* Column Grouping */
                columnGroupingModel={[
                    {
                        groupId: 'Customer',
                        children: [{field: 'firstname'}, {field: 'lastname'}]
                    },

                    {
                        groupId: 'Address',
                        children: [{field: 'streetaddress'}, {field: 'postcode'}, {field: 'city'}]
                    },

                    {
                        groupId: 'Contact',
                        children: [{field: 'email'}, {field: 'phone'}]
                    },

                    {
                        groupId: 'Additional Information',
                        children: [{field: '_links.customer.href'}, {field: '_links.trainings.href'}]
                    },

                ]}
                getRowId={ row => row._links.self.href}
            />
        </div>
        </>
    )
}

export default CustomerList;