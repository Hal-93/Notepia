declare module "toastr" {
  interface ToastrOptions {
    [key: string]: unknown;
  }
  interface Toastr {
    options: ToastrOptions;
    success(message: string, title?: string, overrides?: ToastrOptions): void;
    info(message: string, title?: string, overrides?: ToastrOptions): void;
    warning(message: string, title?: string, overrides?: ToastrOptions): void;
    error(message: string, title?: string, overrides?: ToastrOptions): void;
    clear(): void;
    remove(): void;
  }
  const toastr: Toastr;
  export default toastr;
}
