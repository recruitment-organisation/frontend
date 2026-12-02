import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class ChunkLoadErrorHandler implements ErrorHandler {
  private readonly reloadKey = 'frontend-chunk-reload-at';

  handleError(error: unknown): void {
    console.error(error);

    const message = this.errorMessage(error);
    const chunkLoadFailure = /Failed to fetch dynamically imported module|Loading chunk [\w-]+ failed|ChunkLoadError/i.test(message);
    if (!chunkLoadFailure) return;

    const now = Date.now();
    const previousReload = Number(sessionStorage.getItem(this.reloadKey) ?? 0);
    if (now - previousReload < 60_000) return;

    sessionStorage.setItem(this.reloadKey, String(now));
    window.location.reload();
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error) return error.message;
    if (typeof error === 'object' && error !== null) {
      const value = error as { message?: unknown; rejection?: { message?: unknown } };
      return String(value.message ?? value.rejection?.message ?? error);
    }
    return String(error);
  }
}
