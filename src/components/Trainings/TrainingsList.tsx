import { useState, useEffect } from "react";
import type { TrainingData } from "../../types";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRenderCellParams} from "@mui/x-data-grid";
import { deleteTraining, getTrainings } from "../../APIs/TrainingsApi";
import { format } from "date-fns";
import AddTraining from "./AddTraining";
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Snackbar} from "@mui/material";


/** SOURCES
 * 1. date-fns documantation: https://date-fns.org/docs/Getting-Started
 * 2. MUI Data Grid CSV Export: https://mui.com/x/react-data-grid/export/?utm_source=chatgpt.com
 * 3. Box Layout https://mui.com/material-ui/react-box/
 */


function TrainingsList() {
    const [trainings, setTrainings] = useState<TrainingData[] | null>();
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        {
            field: 'date', 
            headerName: 'Date', 
            valueFormatter: (value) => format(new Date(value), "MM/dd/yyyy hh:mm"), /* sources: 1,2 */
            width: 150
        },

        {
            field: 'duration', 
            headerName: 'Duration',
            valueFormatter: (value) => `${value} minutes` /* source: 2 */
        }, 

        {
            field: 'activity', 
            headerName: 'Activity', 
            width: 150
        },

        {
            field: '_links.training.href',
            headerName: 'Session',
            width: 85

        },

        {
            field:  '_links.customer.href',
            headerName: 'Customer',
            width: 160
       
        },
        {
            field:  '_links.self.href',
            headerName: '',
            renderCell: (params: GridRenderCellParams) =>
                <IconButton onClick={() => handleDelete(params.row._links.self.href)}>
                <DeleteIcon color="error" />
                </IconButton>,
            width: 50
        }
       
        
    ]

    const fetchTrainings = () => {
        getTrainings()
        .then(data => setTrainings(data._embedded.trainings))
        .catch(err => console.error(err))
    }

    useEffect( () => {
        fetchTrainings();
    },[]);

    const handleDelete = (url: string) => {
        if (window.confirm('Are you sure?')) {
            deleteTraining(url)
                .then(() => {
                    fetchTrainings();
                    setOpen(true);
                })

                .catch(err => console.error(err));
        }
    }

    return(
        <>
        <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}> {/* source: 3 */}
            <AddTraining  fetchTrainings={fetchTrainings} />
        </Box>
        
        <div style={ {width: '100%', height: 500, marginTop: 10}}>
            <DataGrid
                rows={trainings || []}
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
export default TrainingsList;