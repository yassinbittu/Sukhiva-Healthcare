// PLACEHOLDERS ONLY. Replace with real, consented profiles.
export const categories = ['Nurses', 'Caregivers', 'Home Attendants', 'Physiotherapists'];
const designation = { Nurses: 'Professional Nurse', Caregivers: 'Trained Caregiver', 'Home Attendants': 'Home Attendant', Physiotherapists: 'Physiotherapist' };
export const caregivers = categories.flatMap((c, i) => [1, 2].map((n) => ({ id: `${i}-${n}`, category: c, photo: `caregiver-${i + 1}-${n}`, name: 'Name to be added', designation: designation[c], qualification: 'To be added', experience: 'To be added' })));
