import Navbar from "../components/Navbar";
import { useLocation } from "react-router-dom";

import {
    Avatar,
    Box,
    Chip,
    Container,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import {
    Upload,
    ScanText,
    Database,
    ShieldAlert,
    Blocks,
    BrainCircuit,
    CircleCheckBig,
} from "lucide-react";


export default function AuditTrail() {
    const location = useLocation();
    const verification = location.state?.verification;

    const auditEvents = [
        {
            title: "Document Uploaded",
            description: verification
                ? `${verification.candidate} uploaded ${verification.document}`
                : "Document uploaded",
            time: "10:15 AM",
            color: "#2563eb",
            icon: <Upload size={22} />,
            status: "Completed",
        },
        {
            title: "OCR Extraction",
            description: "Text extracted successfully",
            time: "10:15:08 AM",
            color: "#16a34a",
            icon: <ScanText size={22} />,
            status: "Completed",
        },
        {
            title: "Metadata Validation",
            description: "Document metadata verified",
            time: "10:15:12 AM",
            color: "#9333ea",
            icon: <Database size={22} />,
            status: "Completed",
        },
        {
            title: "Forgery Detection",
            description: "No manipulated regions detected",
            time: "10:15:18 AM",
            color: "#f59e0b",
            icon: <ShieldAlert size={22} />,
            status: "Passed",
        },
        {
            title: "Blockchain Audit",
            description: "Hash stored in Hyperledger Fabric",
            time: "10:15:24 AM",
            color: "#0f766e",
            icon: <Blocks size={22} />,
            status: "Stored",
        },
        {
            title: "AI Risk Analysis",
            description: "Overall risk score calculated",
            time: "10:15:28 AM",
            color: "#7c3aed",
            icon: <BrainCircuit size={22} />,
            status: "Low Risk",
        },
        {
            title:
                verification?.status === "Verified"
                    ? "Verification Completed"
                    : verification?.status === "Review"
                        ? "Manual Review Required"
                        : "Document Rejected",

            description:
                verification?.status === "Verified"
                    ? "Document marked as VERIFIED"
                    : verification?.status === "Review"
                        ? "Document sent for MANUAL REVIEW"
                        : "Document marked as REJECTED",

            time: "10:15:32 AM",

            color:
                verification?.status === "Verified"
                    ? "#15803d"
                    : verification?.status === "Review"
                        ? "#f59e0b"
                        : "#dc2626",

            icon: <CircleCheckBig size={22} />,

            status: verification?.status,
        },
    ];
    return (
        <>
            <Navbar />

            <Container
                maxWidth="md"
                sx={{
                    mt: 5,
                    mb: 5,
                }}
            >
                <Typography variant="h4" fontWeight="bold">
                    Blockchain Audit Trail
                </Typography>

                <Typography color="text.secondary" mb={4}>
                    {verification
                        ? `Audit history for ${verification.document}`
                        : "Audit history for selected document"}
                </Typography>

                <Paper
                    sx={{
                        p: 3,
                        borderRadius: 4,
                        mb: 4,
                    }}
                >
                    <Typography variant="h6" gutterBottom>
                        Employee Details
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Typography>
                        <b>Employee ID:</b> {verification?.id}
                    </Typography>

                    <Typography>
                        <b>Employee:</b> {verification?.candidate}
                    </Typography>

                    <Typography>
                        <b>Document:</b> {verification?.document}
                    </Typography>

                    <Typography>
                        <b>Status:</b> {verification?.status}
                    </Typography>

                    <Typography>
                        <b>Date:</b> {verification?.date}
                    </Typography>
                </Paper>

                <Paper
                    sx={{
                        p: 4,
                        borderRadius: 4,
                    }}
                >
                    <Stack spacing={0}>
                        {auditEvents.map((event, index) => (
                            <Box key={index}>

                                <Box
                                    display="flex"
                                    alignItems="flex-start"
                                >
                                    <Avatar
                                        sx={{
                                            bgcolor: event.color,
                                            width: 48,
                                            height: 48,
                                        }}
                                    >
                                        {event.icon}
                                    </Avatar>

                                    <Box ml={3} flex={1}>
                                        <Box
                                            display="flex"
                                            justifyContent="space-between"
                                            alignItems="center"
                                        >
                                            <Typography
                                                variant="h6"
                                            >
                                                {event.title}
                                            </Typography>

                                            <Chip
                                                label={event.status}
                                                color={
                                                    event.status === "Verified"
                                                        ? "success"
                                                        : event.status === "Rejected"
                                                            ? "error"
                                                            : event.status === "Review"
                                                                ? "warning"
                                                                : event.status === "Passed"
                                                                    ? "success"
                                                                    : event.status === "Completed"
                                                                        ? "primary"
                                                                        : event.status === "Stored"
                                                                            ? "secondary"
                                                                            : "warning"
                                                }
                                            />
                                        </Box>

                                        <Typography
                                            color="text.secondary"
                                            mt={1}
                                        >
                                            {event.description}
                                        </Typography>

                                        <Typography
                                            fontSize={13}
                                            color="gray"
                                            mt={1}
                                        >
                                            {event.time}
                                        </Typography>
                                    </Box>
                                </Box>

                                {index !== auditEvents.length - 1 && (
                                    <Box
                                        sx={{
                                            ml: "23px",
                                            mt: 1,
                                            mb: 1,
                                            height: 40,
                                            borderLeft: "3px solid #d1d5db",
                                        }}
                                    />
                                )}

                                {index !== auditEvents.length - 1 && (
                                    <Divider sx={{ mb: 2 }} />
                                )}
                            </Box>
                        ))}
                    </Stack>
                </Paper>
            </Container>
        </>
    );
}