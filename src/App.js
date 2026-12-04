import React,{useState} from "react";
import { 
  Box,
  Paper,
  Button,
  TextField,
  Typography 
} from "@mui/material";

function App() {

  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const handleEmail = (e) =>{setEmail(e.target.value);}
  const handlePassword = (e) =>{setPassword(e.target.value);}

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail('');
    setPassword('');
  }


  return (
    <Box sx={{
      backgroundColor: "rgb(255,255,255)",
      color:"rgb(0,0,0)",
      minHeight: "100vh",
      height:"auto",
      overflowX:"hidden",
      display:"flex",
      flexDirection:"column",
      alignItems:"center",
      justifyContent: "center"
    
     
    }}>

        <Box sx={{
          width: "50%",
          display:"flex",
          flexDirection:"column",
          alignItems:"center",
        }}> 
            <Typography variant="h5">Log In</Typography> 

            <Paper 
              variant="default" 
              elevation={2}
              sx={{
                width:"90%",
                paddingTop:"1%",
                margin:'auto'
              }}>

              <TextField fullWidth 
                label="Email or Username:" 
                type="text"  
                size="small" 
                variant="outlined" 
                value={email}
                onChange={handleEmail}
                  /> 

              <br/><br/>

              <TextField fullWidth 
                label="Password:" 
                type="password"  
                size="small" 
                variant="outlined"
                value={password}
                onChange={handlePassword}
                  />
              <br/><br/>
              <Button fullWidth variant="contained" color="success" onClick={handleSubmit} >Log In</Button>

            </Paper>

        </Box>
    </Box>
  );
}

export default App;
