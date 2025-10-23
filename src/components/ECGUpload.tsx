import { useState } from 'react';
import { ECGData, PatientData } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Progress } from './ui/progress';
import { Upload, FileText, X, Activity, ChevronRight, Info, Zap } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { AnimatedECGLine } from './ECGPattern';

interface ECGUploadProps {
  onSubmit: (data: ECGData) => void;
  patientData: PatientData | null;
}

const ECG_LEADS = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6'];

export function ECGUpload({ onSubmit, patientData }: ECGUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles([...files, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles([...files, ...newFiles]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const toggleLead = (lead: string) => {
    if (selectedLeads.includes(lead)) {
      setSelectedLeads(selectedLeads.filter(l => l !== lead));
    } else {
      setSelectedLeads([...selectedLeads, lead]);
    }
  };

  const handleSubmit = () => {
    if (files.length === 0) {
      alert('Por favor, cargue al menos un archivo ECG');
      return;
    }

    setIsProcessing(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onSubmit({ files, leads: selectedLeads });
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Resumen del Paciente */}
      <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 shadow-lg overflow-hidden relative">
        <div className="absolute top-0 right-0 opacity-5">
          <svg className="w-48 h-48" viewBox="0 0 100 100">
            <path d="M10 50 L20 50 L25 30 L30 70 L35 50 L45 50" stroke="currentColor" strokeWidth="2" fill="none" className="text-blue-600" />
          </svg>
        </div>
        <CardHeader className="border-b border-blue-200 bg-blue-100/50 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            Resumen del Paciente
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 relative">
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium text-slate-700">Edad:</TableCell>
                <TableCell>{patientData?.age} años</TableCell>
                <TableCell className="font-medium text-slate-700">Sexo:</TableCell>
                <TableCell>{patientData?.sex === 'M' ? 'Masculino' : 'Femenino'}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-slate-700">Dolor Torácico:</TableCell>
                <TableCell colSpan={3}>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      patientData?.chestPain === 'typical' ? 'bg-red-500' :
                      patientData?.chestPain === 'atypical' ? 'bg-orange-500' :
                      patientData?.chestPain === 'non-anginal' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    {patientData?.chestPain === 'typical' ? 'Angina Típica' : 
                     patientData?.chestPain === 'atypical' ? 'Angina Atípica' : 
                     patientData?.chestPain === 'non-anginal' ? 'Dolor No Anginoso' : 'Asintomático'}
                  </div>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Área de Carga */}
      <Card className="border-2 border-slate-200 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full group-hover:from-purple-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-slate-50 to-purple-50 border-b border-slate-200 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg shadow-md">
              <Upload className="w-5 h-5 text-white" />
            </div>
            Carga de Electrocardiograma
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 relative">
          <div
            className={`border-3 border-dashed rounded-xl p-10 text-center transition-all ${
              isDragging 
                ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 scale-[1.02]' 
                : 'border-slate-300 bg-gradient-to-br from-slate-50 to-purple-50/30 hover:border-blue-400'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div className="flex flex-col items-center justify-center">
              <div className="relative mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl blur-xl opacity-30"></div>
                <div className="relative w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl flex items-center justify-center border-2 border-purple-300">
                  <Upload className="w-10 h-10 text-purple-600" />
                </div>
              </div>
              <p className="text-slate-700 mb-2">
                Arrastre archivos ECG aquí o haga clic para seleccionar
              </p>
              <p className="text-sm text-slate-500 mb-4">
                Formatos: PNG, JPG, PDF, XML, DICOM
              </p>
              <input
                type="file"
                multiple
                accept="image/*,.pdf,.xml,.dcm"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button type="button" variant="outline" asChild className="cursor-pointer border-2 hover:bg-purple-50 hover:border-purple-400">
                  <span>Seleccionar Archivos</span>
                </Button>
              </label>
            </div>
          </div>

          {/* Lista de Archivos */}
          {files.length > 0 && (
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-5 h-5 text-green-600" />
                <h4 className="text-sm text-slate-700">Archivos Cargados ({files.length})</h4>
              </div>
              <div className="border-2 border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead>Nombre del Archivo</TableHead>
                      <TableHead>Tamaño</TableHead>
                      <TableHead className="w-20">Acción</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {files.map((file, index) => (
                      <TableRow key={index} className="hover:bg-slate-50">
                        <TableCell className="flex items-center gap-2">
                          <div className="p-1.5 bg-blue-100 rounded">
                            <FileText className="w-4 h-4 text-blue-600" />
                          </div>
                          {file.name}
                        </TableCell>
                        <TableCell className="text-slate-600">{(file.size / 1024).toFixed(2)} KB</TableCell>
                        <TableCell>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="hover:bg-red-50"
                          >
                            <X className="w-4 h-4 text-red-600" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selección de Derivaciones */}
      <Card className="border-2 border-green-100 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-green-500/10 to-transparent rounded-bl-full group-hover:from-green-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-green-600 to-emerald-700 rounded-lg shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            Derivaciones ECG de 12 Canales
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 relative">
          <p className="text-sm text-slate-600 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Seleccione las derivaciones presentes en el electrocardiograma
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {ECG_LEADS.map((lead) => (
              <div
                key={lead}
                className={`relative p-4 rounded-xl text-center transition-all cursor-pointer border-2 ${
                  selectedLeads.includes(lead)
                    ? 'bg-gradient-to-br from-green-600 to-emerald-600 border-green-600 text-white shadow-lg scale-105'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-green-400 hover:shadow-md'
                }`}
              >
                <Checkbox
                  id={`lead-${lead}`}
                  checked={selectedLeads.includes(lead)}
                  onCheckedChange={() => toggleLead(lead)}
                  className="hidden"
                />
                <Label 
                  htmlFor={`lead-${lead}`} 
                  className="cursor-pointer block font-mono"
                >
                  {lead}
                </Label>
                {selectedLeads.includes(lead) && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
            ))}
          </div>
          
          {selectedLeads.length === 12 && (
            <Alert className="mt-4 bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-300 shadow-md">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-500 rounded-full">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <AlertDescription className="text-emerald-900">
                  <strong>ECG de 12 derivaciones completo</strong> - Óptimo para análisis
                </AlertDescription>
              </div>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Progreso de Procesamiento */}
      {isProcessing && (
        <Card className="border-2 border-blue-300 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-lg overflow-hidden">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-600 rounded-lg shadow-md animate-pulse">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-900">Procesando electrocardiograma con IA...</p>
                    <p className="text-xs text-slate-600 mt-1">Análisis mediante Deep Learning en progreso</p>
                  </div>
                </div>
                <span className="text-2xl text-blue-600">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-3 shadow-inner" />
              <div className="bg-white/50 rounded-lg p-3 border border-blue-200">
                <AnimatedECGLine />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Información */}
      <Alert className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 shadow-md">
        <Info className="h-5 w-5 text-blue-600" />
        <AlertDescription className="text-blue-900">
          El sistema procesará los datos clínicos junto con las señales electrocardiográficas 
          para generar un informe diagnóstico asistido por inteligencia artificial de última generación
        </AlertDescription>
      </Alert>

      {/* Botones */}
      <div className="flex justify-between pt-4">
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => window.location.reload()}
          className="border-2"
        >
          Cancelar
        </Button>
        <Button
          type="button"
          size="lg"
          onClick={handleSubmit}
          disabled={files.length === 0 || isProcessing}
          className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <Zap className="w-4 h-4 mr-2 animate-pulse" />
              Procesando...
            </>
          ) : (
            <>
              Iniciar Análisis
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
