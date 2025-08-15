export interface IService<T, TCreateDto, TUpdateDto, TId = string> {
  getById(id: TId): Promise<T | null>;
  getAll(): Promise<T[]>;
  create(dto: TCreateDto): Promise<T>;
  update(id: TId, dto: TUpdateDto): Promise<T | null>;
  delete(id: TId): Promise<boolean>;
}

export interface ILogger {
  info(message: string, meta?: any): void;
  error(message: string, meta?: any): void;
  warn(message: string, meta?: any): void;
  debug(message: string, meta?: any): void;
}