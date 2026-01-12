// Augment NodeJS.ProcessEnv to include API_KEY
// This avoids redeclaring the global 'process' variable which causes conflicts
declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
    [key: string]: any;
  }
}
