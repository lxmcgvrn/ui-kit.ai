/** Splits code into lines, LF or CRLF; a trailing newline adds none. Server-safe. */
export function splitLines(code: string): string[] {
  return code.replace(/\r?\n$/, '').split(/\r?\n/)
}
