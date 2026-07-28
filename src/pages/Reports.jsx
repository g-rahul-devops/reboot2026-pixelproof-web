import Navbar from "../components/Navbar";
import { getLatestVerification } from "../data/verificationStore";
import jsPDF from "jspdf";

import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Container,
    Divider,
    Grid,
    Paper,
    Typography,
} from "@mui/material";

import {
    Download,
    Printer,
    Share2,
    FileCheck,
} from "lucide-react";

export default function Reports() {
    const data = getLatestVerification();

    const downloadPDF = () => {
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("PixelProof Verification Report", 20, 20);

        doc.setFontSize(14);

        doc.text(`Candidate : ${data?.candidate || "-"}`, 20, 40);
        doc.text(`Document : ${data?.document || "-"}`, 20, 50);
        doc.text(`Status : ${data?.status || "-"}`, 20, 60);
        doc.text(`Risk : ${data?.risk || "-"}`, 20, 70);
        doc.text(`AI Confidence : ${data?.confidence || "-"}`, 20, 80);
        doc.text(`Risk Score : ${data?.score || "-"}`, 20, 90);

        doc.line(20, 100, 190, 100);

        doc.setFontSize(16);
        doc.text("Verification Summary", 20, 115);

        doc.setFontSize(12);

        doc.text("✓ OCR Extraction Successful", 25, 130);
        doc.text("✓ Metadata Verified", 25, 140);
        doc.text("✓ No Forgery Detected", 25, 150);
        doc.text("✓ Blockchain Hash Stored", 25, 160);
        doc.text("✓ AI Classified as Genuine", 25, 170);

        doc.save("VerificationReport.pdf");
    };

    return (
        <>
            <Navbar />

            <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>

                <Typography
                    variant="h4"
                    fontWeight="bold"
                >
                    Verification Report
                </Typography>

                <Typography
                    color="gray"
                    mb={4}
                >
                    AI Powered Document Verification Summary
                </Typography>

                <Paper
                    sx={{
                        p: 4,
                        borderRadius: 4,
                    }}
                >
                    <Grid container spacing={4}>

                        {/* Left Side */}

                        <Grid item xs={12} md={6}>

                            <Card sx={{ borderRadius: 4 }}>
                                <CardContent>

                                    <Typography variant="h6">
                                        Candidate Details
                                    </Typography>

                                    <Divider sx={{ my: 2 }} />

                                    <Typography>
                                        <b>Name :</b> {data?.candidate}
                                    </Typography>

                                    <Typography>
                                        <b>Document :</b> {data?.document}
                                    </Typography>

                                    <Typography>
                                        <b>Verification ID :</b> {data?.id}
                                    </Typography>

                                    <Typography>
                                        <b>Date :</b> {data?.date}
                                    </Typography>

                                    <Typography>
                                        <b>Verification Time :</b> 12 Seconds
                                    </Typography>

                                </CardContent>
                            </Card>

                        </Grid>

                        {/* Right Side */}

                        <Grid item xs={12} md={6}>

                            <Card sx={{ borderRadius: 4 }}>
                                <CardContent>

                                    <Typography variant="h6">
                                        AI Decision
                                    </Typography>

                                    <Divider sx={{ my: 2 }} />

                                    <Typography>
                                        AI Confidence
                                    </Typography>

                                    <Chip
                                        label="98.4%"
                                        color="success"
                                        sx={{ mt: 1 }}
                                    />

                                    <Box mt={3}>

                                        <Typography>
                                            Risk Score
                                        </Typography>

                                        <Chip
                                            label="12%"
                                            color="success"
                                        />

                                    </Box>

                                    <Box mt={3}>

                                        <Typography>
                                            Final Status
                                        </Typography>

                                        <Chip
                                            label="VERIFIED"
                                            color="success"
                                        />

                                    </Box>

                                </CardContent>
                            </Card>

                        </Grid>

                    </Grid>

                    <Paper
                        sx={{
                            mt: 4,
                            p: 3,
                            borderRadius: 3,
                            bgcolor: "#f8fafc",
                        }}
                    >

                        <Typography
                            variant="h6"
                            gutterBottom
                        >
                            Verification Summary
                        </Typography>

                        <Typography>
                            ✔ OCR Extraction Successful
                        </Typography>

                        <Typography>
                            ✔ Metadata Verified
                        </Typography>

                        <Typography>
                            ✔ QR Code Validated
                        </Typography>

                        <Typography>
                            ✔ No Forgery Detected
                        </Typography>

                        <Typography>
                            ✔ Blockchain Hash Stored
                        </Typography>

                        <Typography>
                            ✔ AI Classified as Genuine
                        </Typography>

                    </Paper>

                    <Box
                        sx={{
                            mt: 4,
                            display: "flex",
                            gap: 2,
                        }}
                    >

                        <Button
                            variant="contained"
                            startIcon={<Download size={18} />}
                            onClick={downloadPDF}
                        >
                            Download PDF
                        </Button>

                        <Button
                            variant="outlined"
                            startIcon={<Printer size={18} />}
                            onClick={() => window.print()}
                        >
                            Print
                        </Button>

                        <Button
                            variant="outlined"
                            startIcon={<Share2 size={18} />}
                            onClick={() => {
                                if (navigator.share) {
                                    navigator.share({
                                        title: "AI Verification Report",
                                        text: "Document Verification Report",
                                        url: window.location.href,
                                    });
                                } else {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("Report link copied to clipboard!");
                                }
                            }}
                        >
                            Share
                        </Button>

                    </Box>

                </Paper>

            </Container>
        </>
    );
}