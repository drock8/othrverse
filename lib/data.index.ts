// Environment-based data layer switching
// TODO: Set NEXT_PUBLIC_USE_SUPABASE=true to use Supabase implementation

// For now, always use in-memory implementation
export * from './data';

// When ready for Supabase:
// const USE_SUPABASE = process.env.NEXT_PUBLIC_USE_SUPABASE === 'true';
// export * from USE_SUPABASE ? './data.supabase' : './data'; 