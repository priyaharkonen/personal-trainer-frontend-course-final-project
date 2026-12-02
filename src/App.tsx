import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CustomerList from "./components/Customers/CustomerList";
import TrainingsList from "./components/Trainings/TrainingsList";

function App() {
 

  return (
    <Container maxWidth="lg" >
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Typography variant="h6">Personal Trainer</Typography>
        </Toolbar>
      </AppBar>
      <CustomerList/>
      <TrainingsList/>
      <CssBaseline />
    </Container>
  )
}

export default App
