import { useState, useEffect } from "react";
import type { CustomerData } from "../../types";
import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { getCustomers, deleteCustomer } from "../../APIs/CustomersApi";
import AddCustomer from "./AddCustomer";
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Snackbar} from "@mui/material";
import UpdateCustomer from "./UpdateCustomer";

/** SOURCES
 * 1. Box Layout https://mui.com/material-ui/react-box/
 * 
 */

function CustomerList() {
    const [customers, setCustomers] = useState<CustomerData[] | null>();
    const [open, setOpen] = useState(false);
    
    const columns: GridColDef[] = [
        { field: 'firstname', headerName: 'First Name'},
        { field: 'lastname', headerName: 'Last Name'},
        { field: 'streetaddress', headerName: 'Street', flex:1, width: 140},
        { field: 'postcode', headerName: 'Postcode'},
        { field: 'city', headerName: 'City'},
        { field: 'email', headerName: 'Email', width: 160},
        { field: 'phone', headerName: 'Phone', width: 120},
        { 
            field: '_links.customer.href',
            headerName: ' ',
            width: 70,
            renderCell: (params: GridRenderCellParams) =>
                <UpdateCustomer fetchCustomers={fetchCustomers} customerData={params.row} />
        },

        {
            field: '_links.trainings.href',
            headerName: '',
            width: 70
            /* This will later contain a link to view and browse through customer's trainings */
        },

        {
            field: '_links.self.href',
            headerName: ' ',
            renderCell: (params: GridRenderCellParams) =>
                <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                <DeleteIcon color="error" />
                </IconButton>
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

    const handleDelete = (url: string) => {
        if (window.confirm('Are you sure?')) {
            deleteCustomer(url)
                .then(() => {
                    fetchCustomers();
                    setOpen(true);
                })

                .catch(err => console.error(err));
        }
    }


    return(
        <>
        <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}> {/* source: 1 */}
            <AddCustomer  fetchCustomers={fetchCustomers} />
        </Box>
        <div style={ {width: '100%', height: 500, marginTop: 10}}>
            <DataGrid 
                rows={customers || []}
                columns={columns}
                autoPageSize
                getRowId={ row => row._links.self.href}
            />
        </div>
        <Snackbar
            open={open}
            message="Customer deleted successfully"
            autoHideDuration={3000}
        />
        </>
    )
}

export default CustomerList;
