import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CustomerList from "./components/Customers/CustomerList";
import TrainingsList from "./components/Trainings/TrainingsList";
import { useState } from "react";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import { Tab } from "@mui/material";

function App() {
  const [value, setValue] = useState('1');
 
  return (
    <Container maxWidth="lg" >
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6">Personal Trainer</Typography>
        </Toolbar>
      </AppBar>
     
      {/* Navigation between lists */}
      <TabContext value={value}>
       
        <TabList
        onChange={(_event, newValue) => setValue(newValue)}
        /* aria-label="Lists" */
        >
          <Tab label="Customers" value={'1'}/>
          <Tab label="Trainings" value={'2'}/>

        </TabList>

        <TabPanel value={'1'}>
          <CustomerList/>
        </TabPanel> 

        <TabPanel value={'2'}  >
          <TrainingsList/>
        </TabPanel> 

      </TabContext>
      
      <CssBaseline />
    </Container>
  )
}

export default App
