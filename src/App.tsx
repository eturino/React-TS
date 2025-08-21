import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import Slider from "@mui/material/Slider";
import PopoverMenu from "./example-components/PopoverMenu";
import ProTip from "./example-components/ProTip";

export default function App() {
  // THIS IS AN EXAMPLE TO CHECK THAT THE SETUP IS WORKING
  // REPLACE THIS WITH YOUR IMPLEMENTATION
  return (
    <Container maxWidth="sm">
      <div className="my-4">
        <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
          Material UI Vite example with Tailwind CSS in TypeScript
        </Typography>
        <Slider
          className="my-4"
          defaultValue={30}
          classes={{ active: "shadow-none" }}
          slotProps={{ thumb: { className: "hover:shadow-none" } }}
        />
        <PopoverMenu />
        <ProTip />
        <Copyright />
      </div>
    </Container>
  );
}

function Copyright() {
  return (
    <Typography
      variant="body2"
      align="center"
      sx={{
        color: "text.secondary",
      }}
    >
      {"Copyright © "}
      <Link color="inherit" href="https://mui.com/">
        Your Website
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}
