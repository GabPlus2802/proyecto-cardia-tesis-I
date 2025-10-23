import { ECGData, PatientData } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  FileText,
  Download,
  Printer,
  RotateCcw,
  Info
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface DiagnosisResultsProps {
  patientData: PatientData | null;
  ecgData: ECGData | null;
  onReset: () => void;
}

export function DiagnosisResults({ patientData, ecgData, onReset }: DiagnosisResultsProps) {
  // Simulación de resultados del modelo
  const ischemiaRisk = 78.5;
  const confidence = 92.3;
  
  const riskLevel = ischemiaRisk > 70 ? 'high' : ischemiaRisk > 40 ? 'medium' : 'low';
  
  // Datos para gráficos
  const probabilityData = [
    { name: 'Isquemia', value: ischemiaRisk, color: '#dc2626' },
    { name: 'Normal', value: 100 - ischemiaRisk, color: '#16a34a' },
  ];

  const featureImportance = [
    { feature: 'Patrón ECG', importance: 85 },
    { feature: 'ST-Elevation', importance: 82 },
    { feature: 'Edad', importance: 72 },
    { feature: 'Dolor Torácico', importance: 68 },
    { feature: 'Onda T', importance: 65 },
    { feature: 'Factores de Riesgo', importance: 58 },
  ];

  const radarData = [
    { subject: 'Clínica', value: 75, fullMark: 100 },
    { subject: 'Morfología ECG', value: 88, fullMark: 100 },
    { subject: 'Ritmo', value: 70, fullMark: 100 },
    { subject: 'Factores Riesgo', value: 65, fullMark: 100 },
    { subject: 'Síntomas', value: 72, fullMark: 100 },
  ];

  const ecgFindings = [
    { finding: 'Elevación del segmento ST en derivaciones V2-V4', severity: 'high', leads: 'V2-V4' },
    { finding: 'Ondas T invertidas en derivaciones laterales', severity: 'medium', leads: 'I, aVL, V5-V6' },
    { finding: 'Prolongación del intervalo QT (460 ms)', severity: 'medium', leads: 'Global' },
    { finding: 'Frecuencia cardiaca: 72 lpm (normal)', severity: 'low', leads: 'N/A' },
  ];

  const riskFactors = [];
  if (patientData?.hypertension) riskFactors.push('Hipertensión Arterial');
  if (patientData?.diabetes) riskFactors.push('Diabetes Mellitus');
  if (patientData?.smoking) riskFactors.push('Tabaquismo');
  if (patientData?.familyHistory) riskFactors.push('Historia Familiar');
  if (patientData?.dyslipidemia) riskFactors.push('Dislipidemia');

  // Función para descargar el reporte
  const downloadReport = () => {
    const date = new Date().toLocaleString('es-ES');
    const reportContent = `
INFORME DIAGNÓSTICO - SISTEMA CardioIA
================================================================

FECHA Y HORA: ${date}

I. DATOS DEL PACIENTE
----------------------------------------------------------------
Edad: ${patientData?.age} años
Sexo: ${patientData?.sex === 'M' ? 'Masculino' : 'Femenino'}
Presión Arterial: ${patientData?.systolicBP || 'N/A'}/${patientData?.diastolicBP || 'N/A'} mmHg
Frecuencia Cardíaca: ${patientData?.heartRate || 'N/A'} lpm
Colesterol Total: ${patientData?.cholesterol || 'N/A'} mg/dL
Glucosa: ${patientData?.glucose || 'N/A'} mg/dL

II. PRESENTACIÓN CLÍNICA
----------------------------------------------------------------
Tipo de Dolor: ${
  patientData?.chestPain === 'typical' ? 'Angina Típica' : 
  patientData?.chestPain === 'atypical' ? 'Angina Atípica' : 
  patientData?.chestPain === 'non-anginal' ? 'Dolor No Anginoso' : 'Asintomático'
}
Síntomas Asociados:
${patientData?.dyspnea ? '- Disnea\n' : ''}${patientData?.palpitations ? '- Palpitaciones\n' : ''}${patientData?.syncope ? '- Síncope\n' : ''}
Factores de Riesgo:
${riskFactors.map(f => `- ${f}`).join('\n')}

III. ANÁLISIS ELECTROCARDIOGRÁFICO
----------------------------------------------------------------
Derivaciones Analizadas: ${ecgData?.leads.join(', ') || 'N/A'}
Número de Archivos: ${ecgData?.files.length || 0}

Hallazgos:
${ecgFindings.map(f => `- ${f.finding} [${f.leads}] - Severidad: ${
  f.severity === 'high' ? 'Alta' : f.severity === 'medium' ? 'Moderada' : 'Baja'
}`).join('\n')}

IV. RESULTADOS DEL ANÁLISIS CON IA
----------------------------------------------------------------
Probabilidad de Isquemia: ${ischemiaRisk.toFixed(1)}%
Confianza del Modelo: ${confidence.toFixed(1)}%
Nivel de Riesgo: ${riskLevel === 'high' ? 'ALTO' : riskLevel === 'medium' ? 'MODERADO' : 'BAJO'}

Importancia de Características:
${featureImportance.map(f => `- ${f.feature}: ${f.importance}%`).join('\n')}

V. RECOMENDACIONES
----------------------------------------------------------------
${riskLevel === 'high' ? `
• Evaluación cardiológica URGENTE recomendada
• Considerar coronariografía
• Pruebas de esfuerzo según criterio médico
• Monitoreo continuo de biomarcadores cardíacos
• Tratamiento antiisquémico según protocolo
` : riskLevel === 'medium' ? `
• Evaluación cardiológica programada en las próximas 24-48h
• Ecocardiograma recomendado
• Prueba de esfuerzo
• Seguimiento de factores de riesgo cardiovascular
` : `
• Control periódico de factores de riesgo
• Seguimiento según protocolo habitual
• Promover hábitos de vida saludables
• Educación en prevención cardiovascular
`}

================================================================
AVISO LEGAL
================================================================
Este informe ha sido generado por un sistema de inteligencia 
artificial como herramienta de apoyo al diagnóstico médico.

Los resultados deben ser interpretados y validados por un 
médico especialista cualificado. Este sistema NO sustituye 
el criterio clínico profesional.

Los datos mostrados son simulados con fines demostrativos.
================================================================
    `;

    const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Informe_CardioIA_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Encabezado del Reporte */}
      <Card className="border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-slate-900 mb-2">INFORME DIAGNÓSTICO ASISTIDO POR IA</CardTitle>
              <p className="text-sm text-slate-600">
                Fecha: {new Date().toLocaleDateString('es-ES', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={downloadReport}>
                <Download className="w-4 h-4 mr-2" />
                Descargar
              </Button>
              <Button variant="outline" size="sm" onClick={printReport}>
                <Printer className="w-4 h-4 mr-2" />
                Imprimir
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Resultado Principal */}
      <Alert 
        variant={riskLevel === 'high' ? 'destructive' : 'default'} 
        className={`border-2 ${
          riskLevel === 'high' ? 'bg-red-50 border-red-300' : 
          riskLevel === 'medium' ? 'bg-amber-50 border-amber-300' : 
          'bg-emerald-50 border-emerald-300'
        }`}
      >
        <div className="flex items-start gap-4">
          {riskLevel === 'high' ? (
            <AlertTriangle className="h-6 w-6 text-red-600 mt-1" />
          ) : riskLevel === 'medium' ? (
            <AlertTriangle className="h-6 w-6 text-amber-600 mt-1" />
          ) : (
            <CheckCircle2 className="h-6 w-6 text-emerald-600 mt-1" />
          )}
          <div className="flex-1">
            <AlertTitle className={`text-lg ${
              riskLevel === 'high' ? 'text-red-900' : 
              riskLevel === 'medium' ? 'text-amber-900' : 
              'text-emerald-900'
            }`}>
              {riskLevel === 'high' ? 'RIESGO ALTO DE ISQUEMIA CARDÍACA' :
               riskLevel === 'medium' ? 'RIESGO MODERADO DE ISQUEMIA CARDÍACA' :
               'RIESGO BAJO DE ISQUEMIA CARDÍACA'}
            </AlertTitle>
            <AlertDescription className={`mt-2 ${
              riskLevel === 'high' ? 'text-red-800' : 
              riskLevel === 'medium' ? 'text-amber-800' : 
              'text-emerald-800'
            }`}>
              <div className="space-y-2">
                <p>
                  Probabilidad de isquemia cardíaca: <strong>{ischemiaRisk.toFixed(1)}%</strong>
                </p>
                <p>
                  Confianza del modelo de IA: <strong>{confidence.toFixed(1)}%</strong>
                </p>
              </div>
            </AlertDescription>
          </div>
        </div>
      </Alert>

      {/* Métricas Principales */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-slate-200">
          <CardHeader className="bg-slate-50">
            <CardTitle className="text-sm text-slate-600">Probabilidad de Isquemia</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-3xl text-slate-900 mb-2">{ischemiaRisk.toFixed(1)}%</div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${riskLevel === 'high' ? 'bg-red-500' : riskLevel === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'}`}
                style={{ width: `${ischemiaRisk}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="bg-slate-50">
            <CardTitle className="text-sm text-slate-600">Confianza del Modelo</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="text-3xl text-slate-900 mb-2">{confidence.toFixed(1)}%</div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: `${confidence}%` }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="bg-slate-50">
            <CardTitle className="text-sm text-slate-600">Archivos Analizados</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl text-slate-900">{ecgData?.files.length || 0}</span>
              <span className="text-sm text-slate-600">archivos</span>
            </div>
            <p className="text-xs text-slate-500 mt-2">{ecgData?.leads.length || 0} derivaciones</p>
          </CardContent>
        </Card>
      </div>

      {/* Visualizaciones */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader className="bg-slate-50 border-b border-slate-200">
            <CardTitle className="text-slate-900">Distribución de Probabilidad</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={probabilityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {probabilityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="bg-slate-50 border-b border-slate-200">
            <CardTitle className="text-slate-900">Análisis Multimodal</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Puntuación" dataKey="value" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Importancia de Características */}
      <Card className="border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Importancia de Características en el Diagnóstico</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={featureImportance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="feature" type="category" width={150} />
              <Tooltip />
              <Legend />
              <Bar dataKey="importance" fill="#3b82f6" name="Importancia (%)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Hallazgos del ECG */}
      <Card className="border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Hallazgos Electrocardiográficos
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hallazgo</TableHead>
                <TableHead>Derivaciones</TableHead>
                <TableHead>Severidad</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ecgFindings.map((finding, index) => (
                <TableRow key={index}>
                  <TableCell>{finding.finding}</TableCell>
                  <TableCell className="font-mono">{finding.leads}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={finding.severity === 'high' ? 'destructive' : 'secondary'}
                      className={
                        finding.severity === 'high' ? 'bg-red-500' :
                        finding.severity === 'medium' ? 'bg-amber-500 text-white' :
                        'bg-slate-500'
                      }
                    >
                      {finding.severity === 'high' ? 'Alta' :
                       finding.severity === 'medium' ? 'Moderada' : 'Baja'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Datos del Paciente */}
      <Card className="border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Datos del Paciente</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Edad</TableCell>
                <TableCell>{patientData?.age} años</TableCell>
                <TableCell className="font-medium">Sexo</TableCell>
                <TableCell>{patientData?.sex === 'M' ? 'Masculino' : 'Femenino'}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Presión Arterial</TableCell>
                <TableCell>{patientData?.systolicBP || 'N/A'}/{patientData?.diastolicBP || 'N/A'} mmHg</TableCell>
                <TableCell className="font-medium">Frecuencia Cardíaca</TableCell>
                <TableCell>{patientData?.heartRate || 'N/A'} lpm</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Colesterol Total</TableCell>
                <TableCell>{patientData?.cholesterol || 'N/A'} mg/dL</TableCell>
                <TableCell className="font-medium">Glucosa</TableCell>
                <TableCell>{patientData?.glucose || 'N/A'} mg/dL</TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <Separator className="my-6" />

          <div className="space-y-4">
            <div>
              <h4 className="text-sm text-slate-600 mb-2">Factores de Riesgo</h4>
              <div className="flex flex-wrap gap-2">
                {riskFactors.length > 0 ? (
                  riskFactors.map((factor, index) => (
                    <Badge key={index} variant="outline" className="bg-amber-50 border-amber-300 text-amber-800">
                      {factor}
                    </Badge>
                  ))
                ) : (
                  <span className="text-sm text-slate-500">Ninguno reportado</span>
                )}
              </div>
            </div>

            <div>
              <h4 className="text-sm text-slate-600 mb-2">Síntomas Asociados</h4>
              <div className="flex flex-wrap gap-2">
                {patientData?.dyspnea && <Badge variant="outline">Disnea</Badge>}
                {patientData?.palpitations && <Badge variant="outline">Palpitaciones</Badge>}
                {patientData?.syncope && <Badge variant="outline">Síncope</Badge>}
                {!patientData?.dyspnea && !patientData?.palpitations && !patientData?.syncope && (
                  <span className="text-sm text-slate-500">Ninguno reportado</span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recomendaciones */}
      <Card className="border-slate-200">
        <CardHeader className="bg-slate-50 border-b border-slate-200">
          <CardTitle className="text-slate-900">Recomendaciones Clínicas</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ul className="space-y-2 text-slate-700">
            {riskLevel === 'high' && (
              <>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Evaluación cardiológica <strong>URGENTE</strong> recomendada</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Considerar coronariografía según criterio médico</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Pruebas de esfuerzo y estudios complementarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Monitoreo continuo de biomarcadores cardíacos</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Tratamiento antiisquémico según protocolo institucional</span>
                </li>
              </>
            )}
            {riskLevel === 'medium' && (
              <>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Evaluación cardiológica programada en las próximas 24-48 horas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Realizar ecocardiograma</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Prueba de esfuerzo según disponibilidad</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Seguimiento estricto de factores de riesgo cardiovascular</span>
                </li>
              </>
            )}
            {riskLevel === 'low' && (
              <>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Mantener control periódico de factores de riesgo cardiovascular</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Seguimiento según protocolo institucional habitual</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Promover hábitos de vida saludables</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>Educación en prevención cardiovascular</span>
                </li>
              </>
            )}
          </ul>
        </CardContent>
      </Card>

      {/* Acciones */}
      <div className="flex flex-wrap gap-3 justify-between pt-4">
        <div className="flex gap-3">
          <Button variant="outline" onClick={downloadReport}>
            <Download className="w-4 h-4 mr-2" />
            Descargar Informe
          </Button>
          <Button variant="outline" onClick={printReport}>
            <Printer className="w-4 h-4 mr-2" />
            Imprimir
          </Button>
        </div>
        <Button onClick={onReset} className="bg-blue-600 hover:bg-blue-700">
          <RotateCcw className="w-4 h-4 mr-2" />
          Nuevo Análisis
        </Button>
      </div>

      {/* Disclaimer Legal */}
      <Alert className="bg-slate-100 border-slate-300">
        <Info className="h-4 w-4" />
        <AlertDescription className="text-slate-700">
          <strong>Aviso Legal:</strong> Este informe ha sido generado por un sistema de inteligencia artificial 
          como herramienta de apoyo al diagnóstico. Los resultados deben ser interpretados y validados 
          por un médico especialista cualificado. Este sistema NO sustituye el criterio clínico profesional.
          Los datos mostrados son simulados con fines demostrativos.
        </AlertDescription>
      </Alert>
    </div>
  );
}
