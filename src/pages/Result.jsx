import { Typography } from "@mui/material";

export default function Result() {

  const location = useLocation();

  const fileUrl = location.state?.fileUrl;
  const fileName = location.state?.fileName;

  const aiChecks = [
    {
      title: "OCR Extraction",
      value: 98,
      color: "success",
    },
    {
      title: "Metadata Validation",
      value: 100,
      color: "primary",
    },
    {
      title: "Forgery Detection",
      value: 96,
      color: "warning",
    },
    {
      title: "QR Validation",
      value: 100,
      color: "success",
    },
    {
      title: "Digital Signature",
      value: 95,
      color: "secondary",
    },
  ];

  return (
    <Typography
      variant="h3"
      sx={{ p: 5 }}
    >
      Verification Result
    </Typography>
  );

}