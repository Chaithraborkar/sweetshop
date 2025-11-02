// Minimal local node globals declaration to allow usage of `process` and `process.env`
// This is a small, local workaround when `@types/node` cannot be installed (e.g. offline)
// It intentionally keeps types narrow to avoid pulling in full node typings.

declare namespace NodeJS {
  interface ProcessEnv {
    [key: string]: string | undefined;
  }

  interface Process {
    env: ProcessEnv;
    pid: number;
    // add other commonly used members if needed
    on: (event: string, listener: (...args: any[]) => void) => this;
  }
}

declare var process: NodeJS.Process;

export {};
