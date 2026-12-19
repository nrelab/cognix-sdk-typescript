// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { CognixClient } from '../client';

export abstract class APIResource {
  protected _client: CognixClient;

  constructor(client: CognixClient) {
    this._client = client;
  }
}
