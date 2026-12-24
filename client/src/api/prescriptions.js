// Sample result. Later: POST /api/prescriptions (image), then read recognition_results.lines.
export async function recognisePrescription() {
  return [
    { lineNo: 1, recognizedText: 'Tab. Amoxicillin 500mg', confidenceScore: 0.92, isUncertain: false },
    { lineNo: 2, recognizedText: 'Tab. Paracetamol 500mg tds', confidenceScore: 0.88, isUncertain: false },
    { lineNo: 3, recognizedText: 'Tab. Metf?rm1n 500mg', confidenceScore: 0.54, isUncertain: true },
  ];
}
