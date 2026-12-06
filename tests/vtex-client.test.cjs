const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { test } = require('node:test');
const ts = require('typescript');

const source = fs.readFileSync(require('node:path').join(__dirname, '../node/clients/haydato.ts'), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const exportsMock = {};
class ExternalClient {
  constructor(baseUrl, context, options) {
    assert.equal(baseUrl, 'https://haydato.com');
    assert.equal(options.retries, 0);
    this.http = context.http;
  }
}
vm.runInNewContext(code, { exports: exportsMock, require: () => ({ ExternalClient }) });
const HaydatoClient = exportsMock.default;

test('sends a server key and returns the matching RUC', async () => {
  const data = { ruc: '20000000000', razon_social: 'Ejemplo', estado: 'ACTIVO', condicion: 'HABIDO' };
  const client = new HaydatoClient({
    http: { get: async (url, options) => {
      assert.equal(url, '/api/ruc/20000000000');
      assert.equal(options.headers['x-api-key'], 'mock-key');
      assert.match(options.headers['User-Agent'], /^Haydato-VTEX-IO\//);
      return { success: true, data };
    } },
  });
  assert.equal(await client.getRuc(data.ruc, 'mock-key'), data);
});

test('rejects invalid input and mismatched records', async () => {
  const client = new HaydatoClient({ http: { get: async () => ({ success: true, data: { ruc: '1' } }) } });
  await assert.rejects(client.getRuc('123', 'mock-key'), /se requiere/i);
  await assert.rejects(client.getRuc('20000000000', 'mock-key'), /verificar/);
});
