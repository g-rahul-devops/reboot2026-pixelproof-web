import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  FileCheck,
  FileWarning,
  ShieldCheck,
  ScanSearch,
} from "lucide-react";

const iconMap = {
  "Documents Verified": <ShieldCheck size={34} color="#16a34a" />,
  "Documents Uploaded": <FileCheck size={34} color="#2563eb" />,
  "Fraud Detected": <FileWarning size={34} color="#dc2626" />,
  "AI Accuracy": <ScanSearch size={34} color="#7c3aed" />,
};

export default function DashboardCard({
  title,
  value,
  color,
}) {
  return (
    <Card
      sx={{
        borderRadius: 5,
        boxShadow: 4,
        transition: "0.3s",
        cursor: "pointer",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 8,
        },
      }}
    >
      <CardContent>

        <Box
          display="flex"
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
          alignItems="center"
        >

          <Box>

            <Typography
              color="text.secondary"
              fontSize={15}
            >
              {title}
            </Typography>

            <Typography
              variant="h3"
              fontWeight="bold"
              sx={{
                mt: 2,
                color,
              }}
            >
              {value}
            </Typography>

          </Box>

          <Box>
            {iconMap[title]}
          </Box>

        </Box>

      </CardContent>
    </Card>
  );
}