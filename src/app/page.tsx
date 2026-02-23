'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  CircularProgress,
  Tabs,
  Tab,
  AppBar,
  Toolbar,
  IconButton
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Plus, LayoutDashboard, Database, LogOut } from 'lucide-react';
import RecordDialog from '@/components/RecordDialog';

interface SheetInfo {
  name: string;
  headers: string[];
}

export default function Dashboard() {
  const [sheets, setSheets] = useState<SheetInfo[]>([]);
  const [currentSheetIndex, setCurrentSheetIndex] = useState(0);
  const [data, setData] = useState<any[]>([]);
  const [clients, setClients] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any | null>(null);

  useEffect(() => {
    // Load sheets
    fetch('/api/sheets')
      .then(res => res.json())
      .then(data => {
        setSheets(data);
        if (data.length > 0) {
          loadSheetData(data[0].name);
        }
      });

    // Load clients for dropdown
    fetch('/api/data/Clientes')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Use 'Descripción' or 'Nombre' if available
          const names = data.map(c => c.Descripción || c.descripcion || c.Nombre || c.nombre).filter(Boolean);
          setClients(names);
        }
      })
      .catch(err => console.error('Error loading clients:', err));
  }, []);

  const loadSheetData = async (sheetName: string) => {
    setLoading(true);
    const res = await fetch(`/api/data/${sheetName}`);
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setCurrentSheetIndex(newValue);
    loadSheetData(sheets[newValue].name);
  };

  const currentSheet = sheets[currentSheetIndex];

  const columns: GridColDef[] = currentSheet ? currentSheet.headers.map(h => ({
    field: h,
    headerName: h,
    flex: 1,
    minWidth: 150,
  })) : [];

  const handleSave = async (record: any) => {
    console.log('Saving record:', record);
    const method = editingRecord ? 'PUT' : 'POST';
    const body = editingRecord ? { ...record, id: editingRecord.id } : record;

    try {
      const response = await fetch(`/api/data/${currentSheet.name}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      console.log('Save result:', result);

      if (!response.ok) {
        alert('Error al guardar: ' + (result.error || response.statusText));
      } else {
        setOpenDialog(false);
        setEditingRecord(null);
        loadSheetData(currentSheet.name);
      }
    } catch (error: any) {
      console.error('Fetch error:', error);
      alert('Error de conexión al intentar guardar.');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
        <Toolbar>
          <Database size={24} style={{ marginRight: '12px', color: '#90caf9' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            {process.env.NEXT_PUBLIC_APP_NAME || 'Excel Admin'}
          </Typography>
          <IconButton color="inherit">
            <LogOut size={20} />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Gestiona la información de la planilla: <strong>{currentSheet?.name}</strong>
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Plus size={18} />}
            onClick={() => {
              setEditingRecord(null);
              setOpenDialog(true);
            }}
            sx={{ px: 3, py: 1 }}
          >
            Nuevo Registro
          </Button>
        </Box>

        <Paper sx={{ mb: 2, borderRadius: 2 }}>
          <Tabs
            value={currentSheetIndex}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            {sheets.map((sheet, index) => (
              <Tab key={sheet.name} label={sheet.name} icon={<LayoutDashboard size={16} />} iconPosition="start" />
            ))}
          </Tabs>

          <Box sx={{ height: 600, width: '100%', p: 2 }}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <CircularProgress />
              </Box>
            ) : (
              <DataGrid
                rows={data}
                columns={columns}
                pageSizeOptions={[10, 25, 50]}
                initialState={{
                  pagination: { paginationModel: { pageSize: 10 } },
                }}
                onRowClick={(params) => {
                  setEditingRecord(params.row);
                  setOpenDialog(true);
                }}
                disableRowSelectionOnClick
                sx={{
                  border: 'none',
                  '& .MuiDataGrid-cell:focus': { outline: 'none' },
                  '& .MuiDataGrid-row:hover': { cursor: 'pointer' },
                }}
              />
            )}
          </Box>
        </Paper>
      </Container>

      {currentSheet && (
        <RecordDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onSave={handleSave}
          headers={currentSheet.headers}
          initialData={editingRecord}
          title={editingRecord ? 'Editar Registro' : 'Nuevo Registro'}
          fieldOptions={{
            'Cliente': clients,
            'cliente': clients
          }}
        />
      )}
    </Box>
  );
}
