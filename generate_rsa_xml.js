const { generateKeyPairSync } = require('crypto');
const { writeFileSync, mkdirSync } = require('fs');
const { join } = require('path');

function b64urlToB64(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return s;
}

function wrap(tag, value) {
  return `<${tag}>${value}</${tag}>`;
}

function toXml(jwk) {
  const parts = {
    Modulus: jwk.n,
    Exponent: jwk.e,
    P: jwk.p,
    Q: jwk.q,
    DP: jwk.dp,
    DQ: jwk.dq,
    InverseQ: jwk.qi,
    D: jwk.d,
  };
  let xml = '<RSAKeyValue>\n';
  for (const [tag, val] of Object.entries(parts)) {
    if (!val) continue;
    xml += '  ' + wrap(tag, b64urlToB64(val)) + '\n';
  }
  xml += '</RSAKeyValue>\n';
  return xml;
}

function main() {
  const { privateKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicExponent: 0x10001,
  });

  const jwk = privateKey.export({ format: 'jwk' });
  const xml = toXml(jwk);

  const outDir = join(__dirname, '..', 'keys');
  try { mkdirSync(outDir, { recursive: true }); } catch (e) {}
  const outPath = join(outDir, 'rsa_key.xml');
  writeFileSync(outPath, xml, { encoding: 'utf8' });
  console.log('Wrote', outPath);
}

main();
