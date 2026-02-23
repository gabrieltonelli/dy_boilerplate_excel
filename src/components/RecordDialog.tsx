'use client';

import React, { useState, useEffect } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
} from '@mui/material';

interface RecordDialogProps {
    open: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
    headers: string[];
    initialData?: any;
    title: string;
}

export default function RecordDialog({
    open,
    onClose,
    onSave,
    headers,
    initialData,
    title,
}: RecordDialogProps) {
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            const emptyData = headers.reduce((acc, h) => ({ ...acc, [h]: '' }), {});
            setFormData(emptyData);
        }
    }, [initialData, headers, open]);

    const handleChange = (header: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [header]: e.target.value });
    };

    const handleSave = () => {
        onSave(formData);
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle sx={{ fontWeight: 'bold' }}>{title}</DialogTitle>
            <DialogContent>
                <Box sx={{ mt: 2 }}>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 3
                        }}
                    >
                        {headers.map((header) => {
                            if (header.toLowerCase() === 'id') return null; // ID is usually auto-managed
                            return (
                                <TextField
                                    key={header}
                                    label={header}
                                    fullWidth
                                    value={formData[header] || ''}
                                    onChange={handleChange(header)}
                                    variant="outlined"
                                    InputLabelProps={{ shrink: true }}
                                />
                            );
                        })}
                    </Box>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
                <Button onClick={onClose} color="inherit">
                    Cancelar
                </Button>
                <Button onClick={handleSave} variant="contained" color="primary">
                    Guardar
                </Button>
            </DialogActions>
        </Dialog>
    );
}
