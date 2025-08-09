// Environment-based media layer switching
// TODO: Set NEXT_PUBLIC_USE_SUPABASE=true to use Supabase implementation

// For now, always use in-memory implementation
export * from './media';

// When ready for Supabase:
// const USE_SUPABASE = process.env.NEXT_PUBLIC_USE_SUPABASE === 'true';
// export * from USE_SUPABASE ? './media.supabase' : './media'; 