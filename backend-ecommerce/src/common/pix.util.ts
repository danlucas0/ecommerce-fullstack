function removeAccents(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function cleanText(text: string) {
  return removeAccents(text)
    .replace(/[^\w\s.-]/g, '')
    .trim()
    .toUpperCase();
}

function formatField(id: string, value: string) {
  const size = value.length.toString().padStart(2, '0');
  return `${id}${size}${value}`;
}

function crc16(payload: string) {
  let crc = 0xffff;

  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;

    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc <<= 1;
      }

      crc &= 0xffff;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function generatePixPayload(params: {
  pixKey: string;
  merchantName: string;
  merchantCity: string;
  amount: number;
  txid: string;
}) {
  const pixKey = params.pixKey.trim();
  const merchantName = cleanText(params.merchantName).slice(0, 25);
  const merchantCity = cleanText(params.merchantCity).slice(0, 15);
  const amount = params.amount.toFixed(2);
  const txid = cleanText(params.txid).slice(0, 25) || '***';

  const merchantAccountInfo =
    formatField('00', 'br.gov.bcb.pix') +
    formatField('01', pixKey);

  const additionalDataField = formatField('05', txid);

  const payload =
    formatField('00', '01') +
    formatField('01', '11') +
    formatField('26', merchantAccountInfo) +
    formatField('52', '0000') +
    formatField('53', '986') +
    formatField('54', amount) +
    formatField('58', 'BR') +
    formatField('59', merchantName) +
    formatField('60', merchantCity) +
    formatField('62', additionalDataField) +
    '6304';

  const finalCrc = crc16(payload);

  return payload + finalCrc;
}