'use client';

import React from 'react';
import { signIn } from 'next-auth/react';
import {
    Box,
    Button,
    Container,
    Typography,
    Paper,
    Stack
} from '@mui/material';
import { Lock, Database } from 'lucide-react';

export default function SignIn() {
    return (
        <Box
            sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(circle at center, #1a237e 0%, #0a1929 100%)'
            }}
        >
            <Container maxWidth="xs">
                <Paper
                    elevation={10}
                    sx={{
                        p: 5,
                        borderRadius: 4,
                        textAlign: 'center',
                        bgcolor: 'rgba(10, 25, 41, 0.7)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                >
                    <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
                        <Database size={64} color="#90caf9" />
                    </Box>

                    <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#fff' }}>
                        {process.env.NEXT_PUBLIC_APP_NAME || 'Excel Admin'}
                    </Typography>

                    <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
                        Inicia sesión con tu cuenta corporativa para administrar los datos.
                    </Typography>

                    <Stack spacing={2}>
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<Lock size={20} />}
                            onClick={() => {
                                console.log('Iniciando sesión con azure-ad...');
                                signIn('azure-ad', { callbackUrl: '/' });
                            }}
                            sx={{
                                py: 1.5,
                                bgcolor: '#2f2f2f',
                                color: '#fff',
                                '&:hover': {
                                    bgcolor: '#3f3f3f'
                                }
                            }}
                        >
                            Iniciar sesión con Microsoft
                        </Button>
                    </Stack>

                    <Typography variant="caption" sx={{ mt: 4, display: 'block', color: 'text.disabled' }}>
                        Acceso restringido a personal autorizado.
                    </Typography>
                </Paper>
            </Container>
        </Box>
    );
}
