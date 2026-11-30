import { Exception } from '#aegis/http';
import { HttpStatusCode } from 'axios';

export class ProxyPoolEmptyException extends Exception {
  constructor(message: string = 'No active proxies found for API key') {
    super('ERR_PROXY_POOL_EMPTY', HttpStatusCode.NotFound, message);
  }
}
