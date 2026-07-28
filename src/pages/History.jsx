import Navbar from "../components/Navbar";
import { getVerifications } from "../data/verificationStore";
import { useNavigate } from "react-router-dom";
import Link from "@mui/material/Link";

import {
    Box,
    Button,
    Chip,
    Container,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

import { useMemo, useState } from "react";

export default function History() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const records = getVerifications();

    const filtered = useMemo(() => {
        return records.filter((item) => {
            const employeeId = `EMP${String(records.indexOf(item) + 1).padStart(3, "0")}`;

            return (
                item.employeeId?.toLowerCase().includes(search.toLowerCase()) ||
                item.candidate?.toLowerCase().includes(search.toLowerCase()) ||
                item.document?.toLowerCase().includes(search.toLowerCase())
            );
        });
    }, [records, search]);

    const exportCSV = () => {
        const headers = [
            "Verification ID",
            "Candidate",
            "Document",
            "Status",
            "Risk",
            "Date",
        ];

        const rows = filtered.map((item) => [
            item.id,
            item.candidate,
            item.document,
            item.status,
            item.risk,
            item.date,
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map((row) => row.join(",")),
        ].join("\n");

        const blob = new Blob([csvContent], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "VerificationHistory.csv";
        link.click();

        URL.revokeObjectURL(url);
    };

    return (
        <>
            <Navbar />

            <Container maxWidth="xl" sx={{ mt: 5, mb: 5 }}>
                <Typography variant="h4" fontWeight="bold">
                    Verification History
                </Typography>

                <Typography color="text.secondary" mb={4}>
                    All uploaded and verified documents
                </Typography>

                <Paper sx={{ p: 3, borderRadius: 4, mb: 3 }}>
                    <Box
                        display="flex"
                        gap={2}
                        flexWrap="wrap"
                    >
                        <TextField
                            fullWidth
                            label="Search Employee ID / Document"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <Button
                            fullWidth
                            variant="contained"
                            onClick={exportCSV}
                        >
                            Download Verification History
                        </Button>
                    </Box>
                </Paper>

                <TableContainer
                    component={Paper}
                    sx={{ borderRadius: 4 }}
                >
                    <Table>

                        <TableHead>
                            <TableRow>

                                <TableCell><b>Employee ID</b></TableCell>

                                <TableCell><b>Employee</b></TableCell>

                                <TableCell><b>Document</b></TableCell>

                                <TableCell><b>Risk</b></TableCell>

                                <TableCell><b>Status</b></TableCell>

                                <TableCell><b>Date</b></TableCell>

                            </TableRow>
                        </TableHead>

                        <TableBody>

                            {filtered.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={6}
                                        align="center"
                                    >
                                        No verification history found.
                                    </TableCell>

                                </TableRow>

                            ) : (

                                filtered.map((item) => (

                                    <TableRow
                                        key={item.id}
                                        hover
                                    >

                                        <TableCell>
                                            <Link
                                                component="button"
                                                underline="hover"
                                                onClick={() =>
                                                    navigate("/result", {
                                                        state: {
                                                            verification: item,
                                                        },
                                                    })
                                                }
                                            >
                                                {item.employeeId}
                                            </Link>
                                        </TableCell>

                                        <TableCell>{item.candidate}</TableCell>

                                        <TableCell>
                                            <Link
                                                component="button"
                                                underline="hover"
                                                onClick={() =>
                                                    navigate("/audittrail", {
                                                        state: {
                                                            verification: item,
                                                        },
                                                    })
                                                }
                                            >
                                                {item.document}
                                            </Link>
                                        </TableCell>


                                        <TableCell>

                                            <Chip
                                                label={item.risk}
                                                color={
                                                    item.risk === "Low"
                                                        ? "success"
                                                        : item.risk === "Medium"
                                                            ? "warning"
                                                            : "error"
                                                }
                                            />

                                        </TableCell>

                                        <TableCell>

                                            <Chip
                                                label={item.status}
                                                color={
                                                    item.status === "Verified"
                                                        ? "success"
                                                        : item.status === "Review"
                                                            ? "warning"
                                                            : "error"
                                                }
                                            />

                                        </TableCell>

                                        <TableCell>{item.date}</TableCell>

                                    </TableRow>

                                ))

                            )}

                        </TableBody>

                    </Table>
                </TableContainer>

            </Container>
        </>
    );
}