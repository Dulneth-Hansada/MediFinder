// Sample answers. Later: answers from source_passages (RAG), if the assistant is built.
const KB = {
  paracetamol: 'Paracetamol is used for mild pain and fever. Do not exceed the dose on the label or prescription.',
  amoxicillin: 'Amoxicillin is an antibiotic used for bacterial infections and is taken as prescribed.',
  metformin: 'Metformin is used to manage type 2 diabetes. Take it as directed by your doctor.',
};

export async function askAssistant(question) {
  const key = Object.keys(KB).find((k) => question.toLowerCase().includes(k));
  return key
    ? { text: KB[key], source: 'National medicine reference (sample)' }
    : { text: 'Not found in the available sources. Please ask a pharmacist or doctor.' };
}
