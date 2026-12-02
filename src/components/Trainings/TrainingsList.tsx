import { useState, useEffect } from "react";
import type { TrainingData, TrainingDataWithCustomer } from "../../types";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { getTrainings } from "../../APIs/TrainingsApi";
import { format, compareAsc } from "date-fns";


function TrainingsList() {
    const [trainings, setTrainings] = useState<TrainingData[] | null>();

    const columns: GridColDef[] = [
        {field: 'date', headerName: 'Date', minWidth: 150},
        {field: 'duration', headerName: 'Duration', minWidth:110},
        {field: 'activity', headerName: 'Activity', minWidth: 140},
        {
            field: '_links.training.href',
            headerName: 'Training',
            minWidth: 120

        },
        {
            field:  '_links.customer.href',
            headerName: 'Customer',
            minWidth: 160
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

    return(
        <>
        <div style={ {width: '100%', height: 500, marginTop: 10}}>
            <DataGrid
                rows={trainings || []}
                columns={columns}
                autoPageSize
                getRowId={ row => row._links.self.href}

            />

        </div>
        </>
    )
}
export default TrainingsList;