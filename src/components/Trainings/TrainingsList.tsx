import { useState, useEffect } from "react";
import type { TrainingDataWithCustomer,  TrainingData } from "../../types";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRenderCellParams} from "@mui/x-data-grid";
import { getTrainings, getTrainingsWithCustomer } from "../../APIs/TrainingsApi";
import { format } from "date-fns";
import { Outlet, useOutletContext } from "react-router";

/** SOURCES
 * 1. date-fns documantation: https://date-fns.org/docs/Getting-Started
 * 2. MUI Data Grid CSV Export: https://mui.com/x/react-data-grid/export/?utm_source=chatgpt.com
 * 
 */

function TrainingsList() {
    const [trainings, setTrainings] = useState<TrainingData[] | null>();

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
            width: 150

        },

        {
            field:  '_links.customer.href',
            headerName: 'Customer',
            width: 160,
       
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