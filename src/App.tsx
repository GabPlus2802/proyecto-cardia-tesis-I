import { useState } from 'react';
import { PatientDataForm } from './components/PatientDataForm';
import { ECGUpload } from './components/ECGUpload';
import { DiagnosisResults } from './components/DiagnosisResults';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card } from './components/ui/card';
import { Activity, Heart, FileText, User, Stethoscope } from 'lucide-react';
import { ECGPattern, HeartbeatIcon } from './components/ECGPattern';

export interface PatientData {
  // Datos demográficos
  age: string;
  sex: string;
  
  // Síntomas
  chestPain: string;
  dyspnea: boolean;
  palpitations: boolean;
  syncope: boolean;
  
  // Factores de riesgo
  hypertension: boolean;
  diabetes: boolean;
  smoking: boolean;
  familyHistory: boolean;
  dyslipidemia: boolean;
  
  // Datos clínicos
  systolicBP: string;
  diastolicBP: string;
  heartRate: string;
  cholesterol: string;
  glucose: string;
}

export interface ECGData {
  files: File[];
  leads: string[];
}

function App() {
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [ecgData, setECGData] = useState<ECGData | null>(null);
  const [activeTab, setActiveTab] = useState('patient-data');
  const [showResults, setShowResults] = useState(false);

  const handlePatientDataSubmit = (data: PatientData) => {
    setPatientData(data);
    setActiveTab('ecg-upload');
  };

  const handleECGSubmit = (data: ECGData) => {
    setECGData(data);
    // Simular procesamiento
    setTimeout(() => {
      setShowResults(true);
      setActiveTab('results');
    }, 2000);
  };

  const handleReset = () => {
    setPatientData(null);
    setECGData(null);
    setShowResults(false);
    setActiveTab('patient-data');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 relative overflow-hidden">
      {/* ECG Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <ECGPattern />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-red-100/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-100/30 to-transparent rounded-full blur-3xl"></div>

      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-lg sticky top-0 z-50 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-blue-500/5 to-red-500/5"></div>
        <div className="container mx-auto px-6 py-5 relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-600 rounded-xl blur-md opacity-50"></div>
                <div className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg">
                  <HeartbeatIcon className="w-8 h-8 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-slate-900 bg-gradient-to-r from-red-600 to-blue-600 bg-clip-text text-transparent">
                    CardioIA
                  </h1>
                  <div className="flex items-center gap-1 px-2 py-1 bg-red-100 rounded-full">
                    <Activity className="w-3 h-3 text-red-600" />
                    <span className="text-xs text-red-700">AI-Powered</span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 flex items-center gap-2 mt-1">
                  <Stethoscope className="w-4 h-4" />
                  Sistema de Diagnóstico de Isquemia Cardiaca mediante IA
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 rounded-lg shadow-sm">
                <div className="relative">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                </div>
                <span className="text-sm text-emerald-700">Sistema Operativo</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 max-w-7xl relative z-10">
        <Card className="bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-slate-200/50 overflow-hidden">
          {/* Card Header with Gradient */}
          <div className="relative border-b border-slate-200 bg-gradient-to-r from-slate-50 via-blue-50 to-slate-50 px-8 py-6 overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <svg className="w-48 h-48" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-500" opacity="0.3" />
                <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-500" opacity="0.3" />
                <path d="M100 40 L100 160 M40 100 L160 100" stroke="currentColor" strokeWidth="1" className="text-slate-400" />
              </svg>
            </div>
            <h2 className="text-slate-900 mb-2 relative flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              Análisis Diagnóstico Multimodal
            </h2>
            <p className="text-slate-600 relative">
              Sistema de apoyo al diagnóstico mediante análisis de deep learning de datos clínicos y electrocardiográficos
            </p>
          </div>

          <div className="p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-slate-100 via-blue-50 to-slate-100 p-1 border border-slate-200">
                <TabsTrigger 
                  value="patient-data" 
                  disabled={showResults}
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Datos del Paciente</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="ecg-upload" 
                  disabled={!patientData || showResults}
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    <span>Electrocardiograma</span>
                  </div>
                </TabsTrigger>
                <TabsTrigger 
                  value="results" 
                  disabled={!showResults}
                  className="data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-md transition-all"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    <span>Resultados</span>
                  </div>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="patient-data" className="mt-6">
                <PatientDataForm 
                  onSubmit={handlePatientDataSubmit}
                  initialData={patientData}
                />
              </TabsContent>

              <TabsContent value="ecg-upload" className="mt-6">
                <ECGUpload 
                  onSubmit={handleECGSubmit}
                  patientData={patientData}
                />
              </TabsContent>

              <TabsContent value="results" className="mt-6">
                <DiagnosisResults 
                  patientData={patientData}
                  ecgData={ecgData}
                  onReset={handleReset}
                />
              </TabsContent>
            </Tabs>
          </div>
        </Card>

        {/* Footer Disclaimer */}
        <div className="mt-6 p-5 bg-gradient-to-r from-amber-50 via-amber-100/50 to-amber-50 border-2 border-amber-300 rounded-xl shadow-lg backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-200 rounded-lg">
              <svg className="w-5 h-5 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-amber-900">
                <strong>Aviso Médico:</strong> Este sistema es una herramienta de apoyo al diagnóstico. 
                Los resultados deben ser interpretados por personal médico cualificado especializado en cardiología. 
                No sustituye el juicio clínico profesional.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Heart Animation */}
      <div className="fixed bottom-8 right-8 opacity-10 pointer-events-none">
        <Heart className="w-32 h-32 text-red-500 animate-pulse" />
      </div>
    </div>
  );
}

export default App;
