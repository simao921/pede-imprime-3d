/**
 * CTT Expresso shipping quote — stub layer.
 * Ready to be swapped for the real CTT Expresso API integration.
 *
 * The current implementation returns a deterministic quote based on
 * order weight, subtotal and postal code, mimicking the CTT tarifário.
 */

export type ShippingQuote = {
  carrier: 'CTT Expresso' | 'CTT Correio Verde' | 'Pickup em Alcochete';
  service: string;
  price: number;
  etaDays: number;
  free?: boolean;
};

const ORIGIN_POSTAL = '2890';

export async function getCttQuote(input: {
  postalCode: string;
  weightGrams: number;
  subtotal: number;
}): Promise<ShippingQuote[]> {
  await new Promise((r) => setTimeout(r, 400));

  const clean = input.postalCode.replace(/\D/g, '');
  const island = clean.startsWith('9');
  const nearby = clean.slice(0, 4) === ORIGIN_POSTAL;
  const weightKg = Math.max(0.2, input.weightGrams / 1000);
  const freeThreshold = 79;

  const expresso = Math.round(
    (island ? 12 : nearby ? 3.9 : 5.9) + weightKg * 0.9,
  ) - 0.01;

  const verde = Math.round((island ? 9 : 4.2) + weightKg * 0.5) - 0.05;

  const quotes: ShippingQuote[] = [
    {
      carrier: 'CTT Expresso',
      service: 'Envio 24h · Portugal Continental',
      price: input.subtotal >= freeThreshold ? 0 : expresso,
      etaDays: island ? 3 : 1,
      free: input.subtotal >= freeThreshold,
    },
    {
      carrier: 'CTT Correio Verde',
      service: 'Envio económico · 3-5 dias',
      price: input.subtotal >= 150 ? 0 : verde,
      etaDays: island ? 6 : 4,
      free: input.subtotal >= 150,
    },
    {
      carrier: 'Pickup em Alcochete',
      service: 'Recolha em estúdio · agendamento',
      price: 0,
      etaDays: 0,
      free: true,
    },
  ];

  return quotes;
}

/**
 * Portuguese address autocomplete stub.
 * Ready to be swapped for the CTT/Google Places or geoapi.pt API.
 */
export type AddressSuggestion = {
  street: string;
  postalCode: string;
  city: string;
  country: 'Portugal';
};

const PT_STREETS = [
  { street: 'Rua da Liberdade', postalCode: '2890-000', city: 'Alcochete' },
  { street: 'Avenida 5 de Outubro', postalCode: '1050-051', city: 'Lisboa' },
  { street: 'Rua Sá da Bandeira', postalCode: '4000-427', city: 'Porto' },
  { street: 'Rua do Norte', postalCode: '3800-000', city: 'Aveiro' },
  { street: 'Avenida da Boavista', postalCode: '4100-119', city: 'Porto' },
  { street: 'Rua Direita', postalCode: '2790-000', city: 'Carnaxide' },
  { street: 'Praça do Comércio', postalCode: '1100-148', city: 'Lisboa' },
  { street: 'Rua de Cedofeita', postalCode: '4050-181', city: 'Porto' },
  { street: 'Rua dos Fanqueiros', postalCode: '1100-231', city: 'Lisboa' },
  { street: 'Avenida da República', postalCode: '2775-000', city: 'Parede' },
  { street: 'Rua Alexandre Herculano', postalCode: '1250-011', city: 'Lisboa' },
  { street: 'Rua João de Deus', postalCode: '2830-092', city: 'Barreiro' },
  { street: 'Rua do Salitre', postalCode: '1250-198', city: 'Lisboa' },
  { street: 'Rua da Junqueira', postalCode: '1300-343', city: 'Lisboa' },
  { street: 'Avenida da Liberdade', postalCode: '1250-142', city: 'Lisboa' },
  { street: 'Rua Nova do Almada', postalCode: '1200-289', city: 'Lisboa' },
  { street: 'Rua de Santa Catarina', postalCode: '4000-441', city: 'Porto' },
  { street: 'Rua da Alegria', postalCode: '4000-034', city: 'Porto' },
  { street: 'Rua do Comércio', postalCode: '2500-101', city: 'Caldas da Rainha' },
  { street: 'Avenida do Brasil', postalCode: '1700-062', city: 'Lisboa' },
];

export async function searchPtAddress(q: string): Promise<AddressSuggestion[]> {
  await new Promise((r) => setTimeout(r, 200));
  const query = q.trim().toLowerCase();
  if (query.length < 2) return [];

  return PT_STREETS.filter(
    (s) =>
      s.street.toLowerCase().includes(query) ||
      s.city.toLowerCase().includes(query) ||
      s.postalCode.replace('-', '').includes(query.replace('-', '')),
  )
    .slice(0, 6)
    .map((s) => ({ ...s, country: 'Portugal' as const }));
}
