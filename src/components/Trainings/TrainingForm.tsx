import { DialogContent } from "@mui/material";
import TextField from "@mui/material/TextField";
import type { CustomerData, TrainingData } from "../../types";
import React from "react";
import { format, parseISO } from "date-fns";
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from "@mui/material";

/** SOURCES
 * 1. Select Input: https://mui.com/material-ui/react-select/
 * 
 */

type TrainingFormProps = {
    training: TrainingData
    setTraining: React.Dispatch<React.SetStateAction<TrainingData>>
    customers: CustomerData[];
    customerDisable?:boolean;
}

function TrainingForm( {training, setTraining, customers, customerDisable = false}: TrainingFormProps) {
    
    return(
        <DialogContent>
            <TextField
            required
            margin="dense"
            label="Date"
            type="date"
            value={training.date?format(parseISO(training.date), "dd.MM.yyy"): ""}
            onChange={event => setTraining({ ...training, date: event.target.value })}
            fullWidth
            variant="standard"
            />
            <TextField
            required
            margin="dense"
            label="Duration"
            value={training.duration}
            type="number"
            onChange={event => setTraining({ ...training, duration: Number(event.target.value) })}
            fullWidth
            variant="standard"
            />
            <TextField
            required
            margin="dense"
            label="Activity"
            value={training.activity}
            onChange={event => setTraining({ ...training, activity: event.target.value })}
            fullWidth
            variant="standard"
            />

            <FormControl margin="dense" fullWidth> {/* source: 1 */}
                <InputLabel>Customer</InputLabel>
                
                <Select
                    required
                    value={training.customer || ""}
                    disabled={customerDisable}
                    label="Customer"
                    onChange={event => setTraining({...training, customer: event.target.value})}>
                        
                    {customers.map((customer, index) => (
            
                        <MenuItem key={index} value={customer._links?.self.href}>
                            {customer.firstname} {customer.lastname}
                        </MenuItem>
                    ))}
                </Select>
                <FormHelperText>
                    Select a Customer from the list
                </FormHelperText>

            </FormControl>
        </DialogContent>

    )
}


export default TrainingForm;