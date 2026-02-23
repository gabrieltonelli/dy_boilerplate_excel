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
    MenuItem,
} from '@mui/material';

interface RecordDialogProps {
    open: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
    headers: string[];
    initialData?: any;
    title: string;
    fieldOptions?: { [key: string]: string[] };
}

export default function RecordDialog({
    open,
    onClose,
    onSave,
    headers,
    initialData,
    title,
    fieldOptions = {},
}: RecordDialogProps) {
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            const now = new Date();
            // Simpler local ISO format: YYYY-MM-DDTHH:mm
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const localISODate = `${year}-${month}-${day}T${hours}:${minutes}`;

            const emptyData = headers.reduce((acc, h) => {
                const hLower = h.toLowerCase();
                const isDate = hLower.includes('fecha') || hLower.includes('date') || hLower.includes('hora') || hLower.includes('time');
                return {
                    ...acc,
                    [h]: isDate ? localISODate : ''
                };
            }, {});
            setFormData(emptyData);
        }
    }, [initialData, headers, open]);

    const handleChange = (header: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [header]: e.target.value });
    };

    const handleSave = () => {
        onSave(formData);
    };

    const isDateField = (header: string) => {
        const h = header.toLowerCase();
        return h.includes('fecha') || h.includes('date') || h.includes('hora') || h.includes('time');
    };

    const formatValueForInput = (header: string, value: any) => {
        if (!value) return '';
        if (isDateField(header)) {
            try {
                const date = new Date(value);
                if (!isNaN(date.getTime())) {
                    // format YYYY-MM-DDTHH:mm for datetime-local
                    return date.toISOString().slice(0, 16);
                }
            } catch (e) {
                return value;
            }
        }
        return value;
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
                            if (header.toLowerCase() === 'id') return null;
                            const isDate = isDateField(header);
                            const options = fieldOptions[header] || fieldOptions[header.toLowerCase()];

                            return (
                                <TextField
                                    key={header}
                                    label={header}
                                    type={isDate ? "datetime-local" : "text"}
                                    select={!!options}
                                    fullWidth
                                    value={formatValueForInput(header, formData[header])}
                                    onChange={handleChange(header)}
                                    variant="outlined"
                                    InputLabelProps={{ shrink: true }}
                                >
                                    {options && options.map((option) => (
                                        <MenuItem key={option} value={option}>
                                            {option}
                                        </MenuItem>
                                    ))}
                                </TextField>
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
