import React,{useState} from "react";
import { Avatar,MenuItem, Container, Grid, Icon, IconButton, Link, Menu, Typography } from "@mui/material";
import ganapathi from "./assets/ganapathi.jpg";
import MenuIcon from "@mui/icons-material/Menu";

export default function Muireact() {
  const[user,setUser]=useState(null);
  const menuItems = ["Account", "Profile", "Sign Out", "settings"];
  const handleMenu = (e) => {
    setUser(e.currentTarget);
  };
  const handleMenuClose = () => {
    setUser(null);
  }
  return (
    <>
    <Container sx={{ mt: 1,backgroundColor: "#F5FCFF", border: "1px solid black", p: 5, borderRadius: 2}}>
      <Grid container alignItems="center" justifyContent="space-between">
        <Grid size={1}>
          <Avatar    src={ganapathi}sx={{ fontSize: 40,color: "primary.main", bgcolor: "secondary.main",
              width: 80, height: 80,border: "2px solid black"}}/>
            <Typography variant="h6" sx={{ color: "text.primary" }}>
            Ganapathi
          </Typography>
        </Grid>
        <Grid size={11} sx={{ display: "flex",padding: 2, justifyContent: "space-between", alignItems: "center",paddingLeft: 20, color: "text.primary" }}>
          <Link href="#" underline="none" sx={{ color: "text.primary" }}>
            About
          </Link>

          <Link href="#" underline="none" sx={{ color: "text.primary" }}>
            Services
          </Link>

          <Link href="#" underline="none" sx={{ color: "text.primary" }}>
            Portfolio
          </Link>

          <Link href="#" underline="none" sx={{ color: "text.primary" }}>
            Contact
          </Link>
        </Grid>
      </Grid>
    </Container>
    <Container sx={{ display: "flex", mt: 2, p: 2, }}>
     <Grid size={1} sx={{ display: "flex", alignItems: "center", color: "text.primary" }}>
      <IconButton onClick={handleMenu} aria-label="menu" sx={{ color: "text.primary" }}>
        <MenuIcon/>
      </IconButton>
      <Menu
        anchorEl={user}
        open={Boolean(user)}
        onClose={handleMenuClose}
      >
        {menuItems.map((item, index) => (
          <MenuItem key={index} onClick={handleMenuClose}>
            {item}
          </MenuItem>
        ))}
      </Menu>
      </Grid>
        
    </Container>
    
   </>
)}