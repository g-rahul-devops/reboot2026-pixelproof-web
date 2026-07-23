import { Card, CardContent, Typography } from "@mui/material";

export default function DashboardCard({
  title,
  value,
  color,
}) {
  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: 3,
      }}
    >
      <CardContent>
        <Typography color="gray">
          {title}
        </Typography>

        <Typography
          variant="h4"
          sx={{
            mt: 2,
            color,
            fontWeight: 700,
          }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}