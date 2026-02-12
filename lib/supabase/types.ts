export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      ingredients: {
        Row: {
          id: string;
          name: string;
          name_ko: string | null;
          category: string;
          ph_min: number | null;
          ph_max: number | null;
          efficacy_tags: string[];
          mechanism_description: string | null;
          inci_name: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["ingredients"]["Row"],
          "id" | "created_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["ingredients"]["Insert"]
        >;
      };
      interaction_rules: {
        Row: {
          id: string;
          ingredient_a_id: string;
          ingredient_b_id: string;
          relation_type: "synergy" | "conflict" | "neutral";
          severity: number;
          reason: string | null;
          scientific_reference: string | null;
        };
        Insert: Omit<
          Database["public"]["Tables"]["interaction_rules"]["Row"],
          "id"
        >;
        Update: Partial<
          Database["public"]["Tables"]["interaction_rules"]["Insert"]
        >;
      };
      products: {
        Row: {
          id: string;
          brand: string;
          name: string;
          image_url: string | null;
          amazon_url: string | null;
          category: string;
          texture_type: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["products"]["Row"],
          "id" | "created_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["products"]["Insert"]
        >;
      };
      product_ingredients: {
        Row: {
          product_id: string;
          ingredient_id: string;
          concentration_level: number | null;
        };
        Insert: Database["public"]["Tables"]["product_ingredients"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["product_ingredients"]["Insert"]
        >;
      };
      barrier_score_weights: {
        Row: {
          ingredient_id: string;
          soothing_score: number;
          irritation_score: number;
        };
        Insert: Database["public"]["Tables"]["barrier_score_weights"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["barrier_score_weights"]["Insert"]
        >;
      };
      texture_profiles: {
        Row: {
          product_id: string;
          stickiness: number;
          absorption_sec: number;
          tingle_level: number;
          weight_order: number;
        };
        Insert: Database["public"]["Tables"]["texture_profiles"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["texture_profiles"]["Insert"]
        >;
      };
      k_methods: {
        Row: {
          id: string;
          product_id: string;
          method_type: string;
          description: string;
          icon_name: string | null;
        };
        Insert: Omit<Database["public"]["Tables"]["k_methods"]["Row"], "id">;
        Update: Partial<
          Database["public"]["Tables"]["k_methods"]["Insert"]
        >;
      };
      devices: {
        Row: {
          id: string;
          name: string;
          usage_step: number;
          compatible_categories: string[];
        };
        Insert: Omit<Database["public"]["Tables"]["devices"]["Row"], "id">;
        Update: Partial<
          Database["public"]["Tables"]["devices"]["Insert"]
        >;
      };
      recipes: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          skin_concern_tags: string[];
          total_barrier_score: number | null;
          purchase_count: number;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["recipes"]["Row"],
          "id" | "created_at" | "purchase_count"
        >;
        Update: Partial<
          Database["public"]["Tables"]["recipes"]["Insert"]
        >;
      };
      recipe_products: {
        Row: {
          recipe_id: string;
          product_id: string;
          step_order: number;
        };
        Insert: Database["public"]["Tables"]["recipe_products"]["Row"];
        Update: Partial<
          Database["public"]["Tables"]["recipe_products"]["Insert"]
        >;
      };
      affiliate_links: {
        Row: {
          id: string;
          product_id: string;
          platform: "amazon" | "yesstyle";
          url: string;
          commission_rate: number | null;
        };
        Insert: Omit<
          Database["public"]["Tables"]["affiliate_links"]["Row"],
          "id"
        >;
        Update: Partial<
          Database["public"]["Tables"]["affiliate_links"]["Insert"]
        >;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
