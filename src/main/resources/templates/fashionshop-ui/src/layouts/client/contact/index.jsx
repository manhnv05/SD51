import React, { useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import {
    Box,
    Typography,
    Grid,
    Paper,
    Stack,
    TextField,
    Button,
    Divider,
    useMediaQuery,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const isMobile = useMediaQuery("(max-width:900px)");

    function handleChange(e) {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
        // Thực tế sẽ gửi form đi tại đây
    }

    return (
        <Box sx={{ bgcolor: "#f7fafd", minHeight: "100vh" }}>
            <Header />

            {/* Banner */}
            <Box
                sx={{
                    width: "100%",
                    height: isMobile ? 110 : 170,
                    bgcolor: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 3,
                    mt: 2,
                    background:
                        "url(https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1200&q=80) center/cover",
                    borderRadius: { xs: "0 0 14px 14px", md: "0 0 32px 32px" },
                    boxShadow: "0 6px 32px 0 #bde0fe22"
                }}
            >
                <Typography
                    variant={isMobile ? "h4" : "h3"}
                    fontWeight={900}
                    sx={{
                        color: "#205072",
                        letterSpacing: 1.2,
                        textShadow: "0 3px 15px #fff9",
                        bgcolor: "rgba(255,255,255,0.82)",
                        px: isMobile ? 3 : 7,
                        py: 1.2,
                        borderRadius: 8,
                        border: "1.5px solid #bde0fe"
                    }}
                >
                    Liên hệ
                </Typography>
            </Box>

            {/* Contact Content */}
            <Box
                sx={{
                    maxWidth: 900,
                    mx: "auto",
                    px: 2,
                    mt: 2,
                    mb: 7,
                    textAlign: "center",
                }}
            >
                <Typography
                    variant="h4"
                    fontWeight={900}
                    sx={{ mb: 1.5, color: "#205072", letterSpacing: 1.1 }}
                >
                    Chúng tôi luôn sẵn sàng hỗ trợ
                </Typography>
                <Typography sx={{ color: "#666", mb: 4, fontSize: 16 }}>
                    Gửi cho chúng tôi tin nhắn — câu hỏi, góp ý hoặc hợp tác. Chúng tôi sẽ phản hồi trong vòng 24 giờ.
                </Typography>
                <Grid container spacing={5} justifyContent="center" alignItems="flex-start">
                    <Grid item xs={12} md={5}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: isMobile ? 2 : 3,
                                borderRadius: 6,
                                bgcolor: "#fff",
                                boxShadow: "0 4px 18px 0 #bde0fe22",
                                mb: { xs: 3, md: 0 },
                                border: "1.5px solid #e3f0fa"
                            }}
                        >
                            <Stack spacing={3} alignItems="flex-start">
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <LocationOnIcon sx={{ fontSize: 28, color: "#ffb300", mt: 0.5 }} />
                                    <Box textAlign="left">
                                        <Typography sx={{ fontWeight: 700, fontSize: 16.5, color: "#205072" }}>Địa chỉ</Typography>
                                        <Typography sx={{ color: "#666", fontSize: 15.2, mt: 0.3 }}>
                                            1234 Main Street<br />Hanoi, Vietnam
                                        </Typography>
                                    </Box>
                                </Stack>
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <PhoneIcon sx={{ fontSize: 26, color: "#43a047", mt: 0.3 }} />
                                    <Box textAlign="left">
                                        <Typography sx={{ fontWeight: 700, fontSize: 16.5, color: "#205072" }}>Số điện thoại</Typography>
                                        <Typography sx={{ color: "#666", fontSize: 15.2, mt: 0.3 }}>
                                            (+84) 357 420 420
                                        </Typography>
                                    </Box>
                                </Stack>
                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <AccessTimeIcon sx={{ fontSize: 25, color: "#1976d2", mt: 0.2 }} />
                                    <Box textAlign="left">
                                        <Typography sx={{ fontWeight: 700, fontSize: 16.5, color: "#205072" }}>Thời gian làm việc</Typography>
                                        <Typography sx={{ color: "#666", fontSize: 15.2, mt: 0.3 }}>
                                            8:00 - 20:00 (Thứ 2 - Thứ 7)
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Stack>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={7}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2, sm: 4 },
                                borderRadius: 6,
                                boxShadow: "0 4px 18px 0 #bde0fe22",
                                bgcolor: "#fff",
                                textAlign: "left",
                                border: "1.5px solid #e3f0fa"
                            }}
                        >
                            {submitted ? (
                                    <Typography sx={{ color: "#388e3c", fontWeight: 700, fontSize: 17.5 }}>
                                        Cảm ơn bạn! Tin nhắn của bạn đã được gửi.
                                    </Typography>
                                ) : (
                                <form onSubmit={handleSubmit}>
                                    <Grid container spacing={2}>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="h6" sx={{ mb: 1, color: "#205072", fontWeight: 700 }}>
                                                Tên
                                            </Typography>
                                            <TextField
                                                //label="Name"
                                                name="name"
                                                value={form.name}
                                                onChange={handleChange}
                                                size="small"
                                                fullWidth
                                                required
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Typography variant="h6" sx={{ mb: 1, color: "#205072", fontWeight: 700 }}>
                                                Email
                                            </Typography>
                                            <TextField
                                                //label="Email Address"
                                                name="email"
                                                type="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                size="small"
                                                fullWidth
                                                required
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <Typography variant="h6" sx={{ mb: 1, color: "#205072", fontWeight: 700 }}>
                                                Chủ đề
                                            </Typography>
                                            <TextField
                                                //label="Subject"
                                                name="subject"
                                                value={form.subject}
                                                onChange={handleChange}
                                                size="small"
                                                fullWidth
                                                required
                                            />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <Typography variant="h6" sx={{ mb: 1, color: "#205072", fontWeight: 700 }}>
                                                Tin nhắn
                                            </Typography>
                                            <TextField
                                                //label="Message"
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                size="small"
                                                fullWidth
                                                required
                                                multiline
                                                rows={4}
                                            />
                                        </Grid>
                                    </Grid>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        sx={{
                                            mt: 3,
                                            bgcolor: "linear-gradient(90deg,#49a3f1,#1769aa)",
                                            color: "#fff",
                                            fontWeight: 800,
                                            fontSize: 16.5,
                                            px: 5,
                                            borderRadius: 3,
                                            textTransform: "none",
                                            boxShadow: "0 6px 20px rgba(25,118,210,0.12)",
                                            "&:hover": { opacity: 0.95 },
                                        }}
                                    >
                                        Gửi
                                    </Button>
                                </form>
                            )}
                        </Paper>
                    </Grid>
                </Grid>
                {/* Map embed */}
                <Box sx={{ mt: 6 }}>
                    <Paper elevation={0} sx={{ borderRadius: 3, overflow: 'hidden', border: '1px solid #e3f0fa' }}>
                        <iframe
                            title="store-map"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.1234567890123!2d105.8351713148576!3d21.0285119936393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab1234567890%3A0xabcdef1234567890!2sHanoi!5e0!3m2!1sen!2s!4v0000000000000"
                            width="100%"
                            height="320"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        />
                    </Paper>
                </Box>
            </Box>
            <Footer />
        </Box>
    );
}