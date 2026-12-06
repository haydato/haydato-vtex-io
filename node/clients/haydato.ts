import { ExternalClient, InstanceOptions, IOContext } from '@vtex/api'

type RucData = {
  ruc: string
  razon_social: string
  estado: string
  condicion: string
}

export default class HaydatoClient extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super('https://haydato.com', context, { ...options, timeout: 8000, retries: 0 })
  }

  async getRuc(ruc: string, apiKey: string): Promise<RucData> {
    if (!/^\d{11}$/.test(ruc) || !apiKey.trim()) throw new Error('Se requiere un RUC válido y una clave del servidor.')
    const response = await this.http.get<{ success?: boolean; data?: RucData }>(
      `/api/ruc/${ruc}`,
      {
        headers: {
          'x-api-key': apiKey.trim(),
          Accept: 'application/json',
          'User-Agent': 'Haydato-VTEX-IO/0.1 (+https://github.com/haydato/haydato-vtex-io)',
        },
        metric: 'haydato-ruc',
      }
    )
    const result = response?.data
    if (response?.success !== true || result?.ruc !== ruc ||
        ![result.razon_social, result.estado, result.condicion].every(value => typeof value === 'string' && value.trim())) {
      throw new Error('Haydato devolvió una respuesta que no se pudo verificar.')
    }
    return result
  }
}
