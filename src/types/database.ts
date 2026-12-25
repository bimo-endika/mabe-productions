export interface Profile {
  id: string;
  full_name: string;
  institution: string | null;
  whatsapp: string | null;
  role: 'customer' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  category: string;
  image_url: string;
  features: string[];
  price: number | null;
  is_custom: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OrderRequest {
  id: string;
  user_id: string;
  order_code: string;
  package_type: 'sewaan' | 'modul_kostum';
  platform: 'website' | 'aplikasi';
  education_level: 'SD' | 'SMP' | 'SMA' | 'Kuliah';
  rental_months: number | null;
  estimated_price: string;
  grade_level: string | null;
  subject: string | null;
  topic: string | null;
  features: string[];
  material_link: string | null;
  deadline: string | null;
  notes: string | null;
  status: 'menunggu_konfirmasi_wa' | 'diproses' | 'selesai' | 'dibatalkan';
  admin_notes: string | null;
  result_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderRequestWithProfile extends OrderRequest {
  profiles: Profile | null;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, 'created_at' | 'updated_at'> & { created_at?: string; updated_at?: string };
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>> & { updated_at?: string };
      };
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at' | 'updated_at'> & { created_at?: string; updated_at?: string };
        Update: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>> & { updated_at?: string };
      };
      orders: {
        Row: OrderRequest;
        Insert: Omit<OrderRequest, 'id' | 'created_at' | 'updated_at'> & { created_at?: string; updated_at?: string };
        Update: Partial<Omit<OrderRequest, 'id' | 'created_at' | 'updated_at'>> & { updated_at?: string };
      };
    };
  };
}
