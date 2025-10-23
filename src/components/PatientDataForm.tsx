import { useState } from 'react';
import { PatientData } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { AlertCircle, ChevronRight, Heart, Activity, TrendingUp } from 'lucide-react';
import { Separator } from './ui/separator';

interface PatientDataFormProps {
  onSubmit: (data: PatientData) => void;
  initialData: PatientData | null;
}

export function PatientDataForm({ onSubmit, initialData }: PatientDataFormProps) {
  const [formData, setFormData] = useState<PatientData>(initialData || {
    age: '',
    sex: '',
    chestPain: '',
    dyspnea: false,
    palpitations: false,
    syncope: false,
    hypertension: false,
    diabetes: false,
    smoking: false,
    familyHistory: false,
    dyslipidemia: false,
    systolicBP: '',
    diastolicBP: '',
    heartRate: '',
    cholesterol: '',
    glucose: '',
  });

  const [errors, setErrors] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (!formData.age || parseInt(formData.age) < 0 || parseInt(formData.age) > 120) {
      newErrors.push('Edad inválida');
    }
    if (!formData.sex) {
      newErrors.push('Seleccione el sexo del paciente');
    }
    if (!formData.chestPain) {
      newErrors.push('Seleccione el tipo de dolor torácico');
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errors.length > 0 && (
        <Alert variant="destructive" className="border-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <ul className="list-disc list-inside">
              {errors.map((error, i) => (
                <li key={i}>{error}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Datos Demográficos */}
      <Card className="border-2 border-blue-100 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full group-hover:from-blue-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg shadow-md">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span>I. Información Demográfica</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 relative">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="age" className="text-slate-700 flex items-center gap-2">
                Edad (años)
                <span className="text-red-500">*</span>
              </Label>
              <Input
                id="age"
                type="number"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                placeholder="Ej: 65"
                className="border-2 border-slate-300 focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sex" className="text-slate-700 flex items-center gap-2">
                Sexo
                <span className="text-red-500">*</span>
              </Label>
              <Select value={formData.sex} onValueChange={(value) => setFormData({ ...formData, sex: value })}>
                <SelectTrigger className="border-2 border-slate-300 focus:border-blue-500">
                  <SelectValue placeholder="Seleccione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Masculino</SelectItem>
                  <SelectItem value="F">Femenino</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Síntomas */}
      <Card className="border-2 border-red-100 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-red-500/10 to-transparent rounded-bl-full group-hover:from-red-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 border-b border-red-100 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span>II. Presentación Clínica</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-6 relative">
          <div className="space-y-2">
            <Label htmlFor="chestPain" className="text-slate-700 flex items-center gap-2">
              Tipo de Dolor Torácico
              <span className="text-red-500">*</span>
            </Label>
            <Select value={formData.chestPain} onValueChange={(value) => setFormData({ ...formData, chestPain: value })}>
              <SelectTrigger className="border-2 border-slate-300 focus:border-red-500">
                <SelectValue placeholder="Seleccione el tipo de dolor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="typical">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    Angina Típica
                  </div>
                </SelectItem>
                <SelectItem value="atypical">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                    Angina Atípica
                  </div>
                </SelectItem>
                <SelectItem value="non-anginal">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    Dolor Torácico No Anginoso
                  </div>
                </SelectItem>
                <SelectItem value="asymptomatic">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    Asintomático
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          <div>
            <Label className="text-slate-700 mb-3 block">Síntomas Asociados</Label>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all">
                <Checkbox
                  id="dyspnea"
                  checked={formData.dyspnea}
                  onCheckedChange={(checked) => setFormData({ ...formData, dyspnea: checked as boolean })}
                />
                <Label htmlFor="dyspnea" className="cursor-pointer text-slate-700">Disnea</Label>
              </div>

              <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all">
                <Checkbox
                  id="palpitations"
                  checked={formData.palpitations}
                  onCheckedChange={(checked) => setFormData({ ...formData, palpitations: checked as boolean })}
                />
                <Label htmlFor="palpitations" className="cursor-pointer text-slate-700">Palpitaciones</Label>
              </div>

              <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all">
                <Checkbox
                  id="syncope"
                  checked={formData.syncope}
                  onCheckedChange={(checked) => setFormData({ ...formData, syncope: checked as boolean })}
                />
                <Label htmlFor="syncope" className="cursor-pointer text-slate-700">Síncope</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Factores de Riesgo */}
      <Card className="border-2 border-orange-100 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-orange-500/10 to-transparent rounded-bl-full group-hover:from-orange-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-orange-500 to-amber-600 rounded-lg shadow-md">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span>III. Factores de Riesgo Cardiovascular</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <Checkbox
                id="hypertension"
                checked={formData.hypertension}
                onCheckedChange={(checked) => setFormData({ ...formData, hypertension: checked as boolean })}
              />
              <Label htmlFor="hypertension" className="cursor-pointer text-slate-700">Hipertensión Arterial</Label>
            </div>

            <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <Checkbox
                id="diabetes"
                checked={formData.diabetes}
                onCheckedChange={(checked) => setFormData({ ...formData, diabetes: checked as boolean })}
              />
              <Label htmlFor="diabetes" className="cursor-pointer text-slate-700">Diabetes Mellitus</Label>
            </div>

            <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <Checkbox
                id="smoking"
                checked={formData.smoking}
                onCheckedChange={(checked) => setFormData({ ...formData, smoking: checked as boolean })}
              />
              <Label htmlFor="smoking" className="cursor-pointer text-slate-700">Tabaquismo</Label>
            </div>

            <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <Checkbox
                id="familyHistory"
                checked={formData.familyHistory}
                onCheckedChange={(checked) => setFormData({ ...formData, familyHistory: checked as boolean })}
              />
              <Label htmlFor="familyHistory" className="cursor-pointer text-slate-700">Historia Familiar</Label>
            </div>

            <div className="flex items-center space-x-2 p-4 border-2 border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition-all">
              <Checkbox
                id="dyslipidemia"
                checked={formData.dyslipidemia}
                onCheckedChange={(checked) => setFormData({ ...formData, dyslipidemia: checked as boolean })}
              />
              <Label htmlFor="dyslipidemia" className="cursor-pointer text-slate-700">Dislipidemia</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Datos Clínicos */}
      <Card className="border-2 border-purple-100 shadow-lg overflow-hidden relative group hover:shadow-xl transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full group-hover:from-purple-500/20 transition-all"></div>
        <CardHeader className="bg-gradient-to-r from-purple-50 to-fuchsia-50 border-b border-purple-100 relative">
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-lg shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span>IV. Datos Clínicos y Analítica</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6 relative">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="systolicBP" className="text-slate-700">Presión Arterial Sistólica (mmHg)</Label>
              <Input
                id="systolicBP"
                type="number"
                value={formData.systolicBP}
                onChange={(e) => setFormData({ ...formData, systolicBP: e.target.value })}
                placeholder="120"
                className="border-2 border-slate-300 focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="diastolicBP" className="text-slate-700">Presión Arterial Diastólica (mmHg)</Label>
              <Input
                id="diastolicBP"
                type="number"
                value={formData.diastolicBP}
                onChange={(e) => setFormData({ ...formData, diastolicBP: e.target.value })}
                placeholder="80"
                className="border-2 border-slate-300 focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="heartRate" className="text-slate-700 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                Frecuencia Cardíaca (lpm)
              </Label>
              <Input
                id="heartRate"
                type="number"
                value={formData.heartRate}
                onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                placeholder="72"
                className="border-2 border-slate-300 focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cholesterol" className="text-slate-700">Colesterol Total (mg/dL)</Label>
              <Input
                id="cholesterol"
                type="number"
                value={formData.cholesterol}
                onChange={(e) => setFormData({ ...formData, cholesterol: e.target.value })}
                placeholder="200"
                className="border-2 border-slate-300 focus:border-purple-500 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="glucose" className="text-slate-700">Glucosa (mg/dL)</Label>
              <Input
                id="glucose"
                type="number"
                value={formData.glucose}
                onChange={(e) => setFormData({ ...formData, glucose: e.target.value })}
                placeholder="100"
                className="border-2 border-slate-300 focus:border-purple-500 transition-colors"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all">
          Continuar al ECG
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </form>
  );
}
