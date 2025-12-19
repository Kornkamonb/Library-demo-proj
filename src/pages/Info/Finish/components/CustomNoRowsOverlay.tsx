import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const StyledGridOverlay = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  color: theme.palette.text.secondary,
  padding: theme.spacing(2),
  textAlign: "center",
}));

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      <InfoOutlinedIcon sx={{ fontSize: 48, color: "primary.main", mb: 1 }} />
      <Typography variant="h6" gutterBottom>
        No Data Available
      </Typography>
      <Typography variant="body2" color="text.secondary">
        There are currently no records to display.
      </Typography>
      <Typography variant="caption" color="text.disabled" sx={{ mt: 1 }}>
        Please adjust the filters or try again later.
      </Typography>
    </StyledGridOverlay>
  );
}

export default CustomNoRowsOverlay;
