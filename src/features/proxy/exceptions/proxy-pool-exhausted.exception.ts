import { Exception } from '#aegis/http';
import { HttpStatusCode } from 'axios';

export class ProxyPoolExhaustedException extends Exception {
  constructor(
    message: string = 'No available proxy found for submitted target host',
  ) {
    super(
      'ERR_PROXY_POOL_EXHAUSTED',
      HttpStatusCode.ServiceUnavailable,
      message,
    );
  }
}
