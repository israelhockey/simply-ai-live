export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      affiliate_clicks: {
        Row: {
          campaign: string | null
          class_id: string | null
          country: string | null
          created_at: string
          id: string
          session_id: string | null
          source_page: string | null
          tool_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          class_id?: string | null
          country?: string | null
          created_at?: string
          id?: string
          session_id?: string | null
          source_page?: string | null
          tool_id?: string | null
        }
        Update: {
          campaign?: string | null
          class_id?: string | null
          country?: string | null
          created_at?: string
          id?: string
          session_id?: string | null
          source_page?: string | null
          tool_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_clicks_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affiliate_clicks_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "affiliate_clicks_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: false
            referencedRelation: "affiliate_tools"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_conversions: {
        Row: {
          amount_cents: number | null
          created_at: string
          currency: string | null
          id: string
          notes: string | null
          occurred_on: string | null
          status: string
          tool_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          id?: string
          notes?: string | null
          occurred_on?: string | null
          status?: string
          tool_id?: string | null
        }
        Update: {
          amount_cents?: number | null
          created_at?: string
          currency?: string | null
          id?: string
          notes?: string | null
          occurred_on?: string | null
          status?: string
          tool_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_conversions_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: false
            referencedRelation: "affiliate_tools"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_programs: {
        Row: {
          affiliate_network: string | null
          affiliate_url: string | null
          application_status: string | null
          approval_status: string | null
          commission_amount: string | null
          commission_type: string | null
          cookie_duration: string | null
          geo_restrictions: string | null
          program_terms_url: string | null
          terms_verified_at: string | null
          tool_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_network?: string | null
          affiliate_url?: string | null
          application_status?: string | null
          approval_status?: string | null
          commission_amount?: string | null
          commission_type?: string | null
          cookie_duration?: string | null
          geo_restrictions?: string | null
          program_terms_url?: string | null
          terms_verified_at?: string | null
          tool_id: string
          updated_at?: string
        }
        Update: {
          affiliate_network?: string | null
          affiliate_url?: string | null
          application_status?: string | null
          approval_status?: string | null
          commission_amount?: string | null
          commission_type?: string | null
          cookie_duration?: string | null
          geo_restrictions?: string | null
          program_terms_url?: string | null
          terms_verified_at?: string | null
          tool_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_programs_tool_id_fkey"
            columns: ["tool_id"]
            isOneToOne: true
            referencedRelation: "affiliate_tools"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_tools: {
        Row: {
          advantages: NonNullable<Json>
          best_for: string | null
          created_at: string
          description: string
          difficulty: string
          disclosure_text: string | null
          has_free_plan: boolean
          id: string
          is_active: boolean
          is_affiliate: boolean
          limitations: NonNullable<Json>
          logo_url: string | null
          name: string
          official_url: string | null
          outcome_group: string
          public_url: string | null
          slug: string
          sort_order: number
          standard_url: string | null
          starting_price: string | null
          updated_at: string
          used_in_class: boolean
        }
        ComputedFields: never
        Insert: {
          advantages?: NonNullable<Json>
          best_for?: string | null
          created_at?: string
          description?: string
          difficulty?: string
          disclosure_text?: string | null
          has_free_plan?: boolean
          id?: string
          is_active?: boolean
          is_affiliate?: boolean
          limitations?: NonNullable<Json>
          logo_url?: string | null
          name: string
          official_url?: string | null
          outcome_group?: string
          public_url?: string | null
          slug: string
          sort_order?: number
          standard_url?: string | null
          starting_price?: string | null
          updated_at?: string
          used_in_class?: boolean
        }
        Update: {
          advantages?: NonNullable<Json>
          best_for?: string | null
          created_at?: string
          description?: string
          difficulty?: string
          disclosure_text?: string | null
          has_free_plan?: boolean
          id?: string
          is_active?: boolean
          is_affiliate?: boolean
          limitations?: NonNullable<Json>
          logo_url?: string | null
          name?: string
          official_url?: string | null
          outcome_group?: string
          public_url?: string | null
          slug?: string
          sort_order?: number
          standard_url?: string | null
          starting_price?: string | null
          updated_at?: string
          used_in_class?: boolean
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          campaign: string | null
          class_id: string | null
          contact_id: string | null
          created_at: string
          event_name: string
          id: number
          metadata: NonNullable<Json>
          path: string | null
          referral_source: string | null
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          class_id?: string | null
          contact_id?: string | null
          created_at?: string
          event_name: string
          id?: number
          metadata?: NonNullable<Json>
          path?: string | null
          referral_source?: string | null
          session_id?: string | null
        }
        Update: {
          campaign?: string | null
          class_id?: string | null
          contact_id?: string | null
          created_at?: string
          event_name?: string
          id?: number
          metadata?: NonNullable<Json>
          path?: string | null
          referral_source?: string | null
          session_id?: string | null
        }
        Relationships: []
      }
      business_inquiries: {
        Row: {
          contact_name: string
          country: string | null
          created_at: string
          delivery_mode: string | null
          details: string | null
          email: string
          follow_up_due: string | null
          goals: string | null
          id: string
          organization: string
          organization_type: string | null
          participants: string | null
          phone: string | null
          status: string
          timeframe: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_name: string
          country?: string | null
          created_at?: string
          delivery_mode?: string | null
          details?: string | null
          email: string
          follow_up_due?: string | null
          goals?: string | null
          id?: string
          organization: string
          organization_type?: string | null
          participants?: string | null
          phone?: string | null
          status?: string
          timeframe?: string | null
          updated_at?: string
        }
        Update: {
          contact_name?: string
          country?: string | null
          created_at?: string
          delivery_mode?: string | null
          details?: string | null
          email?: string
          follow_up_due?: string | null
          goals?: string | null
          id?: string
          organization?: string
          organization_type?: string | null
          participants?: string | null
          phone?: string | null
          status?: string
          timeframe?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      class_sessions: {
        Row: {
          capacity: number
          class_id: string
          created_at: string
          currency: string
          event_timezone: string
          format: string
          history: NonNullable<Json>
          id: string
          instructor_id: string | null
          is_sample: boolean
          language: string
          price_cents: number
          registration_cutoff_hours: number
          seats_taken: number
          starts_at: string
          status: string
          updated_at: string
          venue_address: string | null
          venue_name: string | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          class_id: string
          created_at?: string
          currency?: string
          event_timezone?: string
          format?: string
          history?: NonNullable<Json>
          id?: string
          instructor_id?: string | null
          is_sample?: boolean
          language?: string
          price_cents?: number
          registration_cutoff_hours?: number
          seats_taken?: number
          starts_at: string
          status?: string
          updated_at?: string
          venue_address?: string | null
          venue_name?: string | null
        }
        Update: {
          capacity?: number
          class_id?: string
          created_at?: string
          currency?: string
          event_timezone?: string
          format?: string
          history?: NonNullable<Json>
          id?: string
          instructor_id?: string | null
          is_sample?: boolean
          language?: string
          price_cents?: number
          registration_cutoff_hours?: number
          seats_taken?: number
          starts_at?: string
          status?: string
          updated_at?: string
          venue_address?: string | null
          venue_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "class_sessions_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_sessions_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      classes: {
        Row: {
          agenda: NonNullable<Json>
          audience: NonNullable<Json>
          base_price_cents: number
          cancellation_policy: string | null
          capacity: number
          category: string
          created_at: string
          currency: string
          description: string
          duration_minutes: number
          format: string
          id: string
          image_url: string | null
          instructor_id: string | null
          is_free: boolean
          is_sample: boolean
          language: string
          learn_points: NonNullable<Json>
          level: string
          outcome: string
          questions_policy: string | null
          replay_included: boolean
          replay_policy: string | null
          requirements: NonNullable<Json>
          seo_description: string | null
          seo_title: string | null
          slug: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agenda?: NonNullable<Json>
          audience?: NonNullable<Json>
          base_price_cents?: number
          cancellation_policy?: string | null
          capacity?: number
          category?: string
          created_at?: string
          currency?: string
          description?: string
          duration_minutes?: number
          format?: string
          id?: string
          image_url?: string | null
          instructor_id?: string | null
          is_free?: boolean
          is_sample?: boolean
          language?: string
          learn_points?: NonNullable<Json>
          level?: string
          outcome: string
          questions_policy?: string | null
          replay_included?: boolean
          replay_policy?: string | null
          requirements?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          agenda?: NonNullable<Json>
          audience?: NonNullable<Json>
          base_price_cents?: number
          cancellation_policy?: string | null
          capacity?: number
          category?: string
          created_at?: string
          currency?: string
          description?: string
          duration_minutes?: number
          format?: string
          id?: string
          image_url?: string | null
          instructor_id?: string | null
          is_free?: boolean
          is_sample?: boolean
          language?: string
          learn_points?: NonNullable<Json>
          level?: string
          outcome?: string
          questions_policy?: string | null
          replay_included?: boolean
          replay_policy?: string | null
          requirements?: NonNullable<Json>
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "classes_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          reason: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          reason?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          reason?: string | null
          status?: string
        }
        Relationships: []
      }
      contact_notes: {
        Row: {
          author_id: string | null
          body: string
          contact_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          contact_id: string
          created_at?: string
          id?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          contact_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_notes_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          campaign: string | null
          country: string | null
          created_at: string
          email: string
          email_normalized: string | null
          first_name: string | null
          id: string
          last_name: string | null
          notes: string | null
          phone: string | null
          primary_interest: string | null
          referral_source: string | null
          source_page: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          country?: string | null
          created_at?: string
          email: string
          email_normalized?: never
          first_name?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          primary_interest?: string | null
          referral_source?: string | null
          source_page?: string | null
          updated_at?: string
        }
        Update: {
          campaign?: string | null
          country?: string | null
          created_at?: string
          email?: string
          email_normalized?: never
          first_name?: string | null
          id?: string
          last_name?: string | null
          notes?: string | null
          phone?: string | null
          primary_interest?: string | null
          referral_source?: string | null
          source_page?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      demo_clicks: {
        Row: {
          campaign: string | null
          created_at: string
          demo: string
          id: string
          lead_id: string | null
          referer: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          created_at?: string
          demo: string
          id?: string
          lead_id?: string | null
          referer?: string | null
          user_agent?: string | null
        }
        Update: {
          campaign?: string | null
          created_at?: string
          demo?: string
          id?: string
          lead_id?: string | null
          referer?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "demo_clicks_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "outreach_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_codes: {
        Row: {
          class_id: string | null
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          kind: string
          max_uses: number | null
          organization: string | null
          updated_at: string
          used_count: number
          value: number
        }
        ComputedFields: never
        Insert: {
          class_id?: string | null
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          max_uses?: number | null
          organization?: string | null
          updated_at?: string
          used_count?: number
          value?: number
        }
        Update: {
          class_id?: string | null
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          max_uses?: number | null
          organization?: string | null
          updated_at?: string
          used_count?: number
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "discount_codes_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_uses: {
        Row: {
          created_at: string
          discount_code_id: string
          id: string
          registration_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_code_id: string
          id?: string
          registration_id?: string | null
        }
        Update: {
          created_at?: string
          discount_code_id?: string
          id?: string
          registration_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discount_uses_discount_code_id_fkey"
            columns: ["discount_code_id"]
            isOneToOne: false
            referencedRelation: "discount_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_uses_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      instructors: {
        Row: {
          bio: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          photo_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          photo_url?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          photo_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      marketing_consents: {
        Row: {
          channel: string
          consent_text: string | null
          contact_id: string
          created_at: string
          granted: boolean
          id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          channel: string
          consent_text?: string | null
          contact_id: string
          created_at?: string
          granted: boolean
          id?: string
          source?: string | null
        }
        Update: {
          channel?: string
          consent_text?: string | null
          contact_id?: string
          created_at?: string
          granted?: boolean
          id?: string
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_consents_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_logs: {
        Row: {
          body_html: string | null
          channel: string | null
          created_at: string
          id: string
          provider_response: Json | null
          recipient: string | null
          related_reference: string | null
          related_type: string | null
          status: string
          subject: string | null
          template_key: string | null
        }
        ComputedFields: never
        Insert: {
          body_html?: string | null
          channel?: string | null
          created_at?: string
          id?: string
          provider_response?: Json | null
          recipient?: string | null
          related_reference?: string | null
          related_type?: string | null
          status?: string
          subject?: string | null
          template_key?: string | null
        }
        Update: {
          body_html?: string | null
          channel?: string | null
          created_at?: string
          id?: string
          provider_response?: Json | null
          recipient?: string | null
          related_reference?: string | null
          related_type?: string | null
          status?: string
          subject?: string | null
          template_key?: string | null
        }
        Relationships: []
      }
      notification_templates: {
        Row: {
          body: string | null
          channel: string
          created_at: string
          id: string
          is_active: boolean
          key: string
          name: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          channel?: string
          created_at?: string
          id?: string
          is_active?: boolean
          key: string
          name: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          body?: string | null
          channel?: string
          created_at?: string
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount_cents: number
          contact_id: string | null
          created_at: string
          currency: string
          discount_cents: number
          discount_code: string | null
          id: string
          idempotency_key: string | null
          metadata: NonNullable<Json>
          provider: string | null
          provider_reference: string | null
          reference: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          contact_id?: string | null
          created_at?: string
          currency?: string
          discount_cents?: number
          discount_code?: string | null
          id?: string
          idempotency_key?: string | null
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_reference?: string | null
          reference: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          contact_id?: string | null
          created_at?: string
          currency?: string
          discount_cents?: number
          discount_code?: string | null
          id?: string
          idempotency_key?: string | null
          metadata?: NonNullable<Json>
          provider?: string | null
          provider_reference?: string | null
          reference?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_leads: {
        Row: {
          business: string
          category: string | null
          contact_name: string | null
          contactability_score: number | null
          created_at: string
          email: string | null
          email_angle: string | null
          fit_score: number | null
          id: string
          last_contacted: string | null
          lead_group: string
          market: string | null
          notes: string | null
          observation: string | null
          opportunity_score: number | null
          outreach_hook: string | null
          phone: string | null
          response: string | null
          source_url: string | null
          status: string
          total_score: number | null
          updated_at: string
          wave: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          business: string
          category?: string | null
          contact_name?: string | null
          contactability_score?: number | null
          created_at?: string
          email?: string | null
          email_angle?: string | null
          fit_score?: number | null
          id?: string
          last_contacted?: string | null
          lead_group?: string
          market?: string | null
          notes?: string | null
          observation?: string | null
          opportunity_score?: number | null
          outreach_hook?: string | null
          phone?: string | null
          response?: string | null
          source_url?: string | null
          status?: string
          total_score?: number | null
          updated_at?: string
          wave?: string | null
          website?: string | null
        }
        Update: {
          business?: string
          category?: string | null
          contact_name?: string | null
          contactability_score?: number | null
          created_at?: string
          email?: string | null
          email_angle?: string | null
          fit_score?: number | null
          id?: string
          last_contacted?: string | null
          lead_group?: string
          market?: string | null
          notes?: string | null
          observation?: string | null
          opportunity_score?: number | null
          outreach_hook?: string | null
          phone?: string | null
          response?: string | null
          source_url?: string | null
          status?: string
          total_score?: number | null
          updated_at?: string
          wave?: string | null
          website?: string | null
        }
        Relationships: []
      }
      partner_sources: {
        Row: {
          code: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          id: string
          order_id: string
          provider: string
          provider_reference: string | null
          raw_event: Json | null
          status: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          currency?: string
          id?: string
          order_id: string
          provider?: string
          provider_reference?: string | null
          raw_event?: Json | null
          status?: string
          verified_at?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          id?: string
          order_id?: string
          provider?: string
          provider_reference?: string | null
          raw_event?: Json | null
          status?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      refunds: {
        Row: {
          amount_cents: number
          created_at: string
          id: string
          order_id: string
          reason: string | null
          recorded_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents: number
          created_at?: string
          id?: string
          order_id: string
          reason?: string | null
          recorded_by?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          id?: string
          order_id?: string
          reason?: string | null
          recorded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "refunds_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      registrations: {
        Row: {
          attended: boolean | null
          campaign: string | null
          class_id: string
          contact_id: string
          country: string | null
          created_at: string
          discount_code: string | null
          email: string
          first_name: string
          goal: string | null
          id: string
          internal_notes: string | null
          is_sample: boolean
          last_name: string | null
          order_id: string | null
          partner_source: string | null
          payment_status: string
          phone: string | null
          reference: string
          referral_source: string | null
          session_id: string
          source_page: string | null
          status: string
          timezone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attended?: boolean | null
          campaign?: string | null
          class_id: string
          contact_id: string
          country?: string | null
          created_at?: string
          discount_code?: string | null
          email: string
          first_name: string
          goal?: string | null
          id?: string
          internal_notes?: string | null
          is_sample?: boolean
          last_name?: string | null
          order_id?: string | null
          partner_source?: string | null
          payment_status?: string
          phone?: string | null
          reference: string
          referral_source?: string | null
          session_id: string
          source_page?: string | null
          status?: string
          timezone?: string | null
          updated_at?: string
        }
        Update: {
          attended?: boolean | null
          campaign?: string | null
          class_id?: string
          contact_id?: string
          country?: string | null
          created_at?: string
          discount_code?: string | null
          email?: string
          first_name?: string
          goal?: string | null
          id?: string
          internal_notes?: string | null
          is_sample?: boolean
          last_name?: string | null
          order_id?: string | null
          partner_source?: string | null
          payment_status?: string
          phone?: string | null
          reference?: string
          referral_source?: string | null
          session_id?: string
          source_page?: string | null
          status?: string
          timezone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "registrations_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      reminder_queue: {
        Row: {
          channel: string
          created_at: string
          id: string
          registration_id: string | null
          send_at: string
          session_id: string | null
          status: string
          template_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          id?: string
          registration_id?: string | null
          send_at: string
          session_id?: string | null
          status?: string
          template_key: string
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          id?: string
          registration_id?: string | null
          send_at?: string
          session_id?: string | null
          status?: string
          template_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "reminder_queue_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reminder_queue_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      resource_downloads: {
        Row: {
          campaign: string | null
          contact_id: string | null
          created_at: string
          id: string
          resource_id: string | null
          source_page: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          contact_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          source_page?: string | null
        }
        Update: {
          campaign?: string | null
          contact_id?: string | null
          created_at?: string
          id?: string
          resource_id?: string | null
          source_page?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resource_downloads_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "resource_downloads_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "resources"
            referencedColumns: ["id"]
          },
        ]
      }
      resources: {
        Row: {
          audience: string | null
          category: string | null
          cover_image_url: string | null
          created_at: string
          description: string
          download_count: number
          file_url: string | null
          id: string
          requires_lead: boolean
          slug: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string
          download_count?: number
          file_url?: string | null
          id?: string
          requires_lead?: boolean
          slug: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string | null
          category?: string | null
          cover_image_url?: string | null
          created_at?: string
          description?: string
          download_count?: number
          file_url?: string | null
          id?: string
          requires_lead?: boolean
          slug?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      session_access: {
        Row: {
          internal_notes: string | null
          session_id: string
          updated_at: string
          zoom_link: string | null
        }
        ComputedFields: never
        Insert: {
          internal_notes?: string | null
          session_id: string
          updated_at?: string
          zoom_link?: string | null
        }
        Update: {
          internal_notes?: string | null
          session_id?: string
          updated_at?: string
          zoom_link?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "session_access_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: true
            referencedRelation: "class_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      site_content: {
        Row: {
          id: string
          key: string
          locale: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          locale?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          locale?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          is_public: boolean
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          is_public?: boolean
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          is_public?: boolean
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          approved: boolean
          class_attended: string | null
          created_at: string
          featured: boolean
          id: string
          location: string | null
          name: string
          photo_url: string | null
          quote: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved?: boolean
          class_attended?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          location?: string | null
          name: string
          photo_url?: string | null
          quote: string
          updated_at?: string
        }
        Update: {
          approved?: boolean
          class_attended?: string | null
          created_at?: string
          featured?: boolean
          id?: string
          location?: string | null
          name?: string
          photo_url?: string | null
          quote?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      waitlist_entries: {
        Row: {
          created_at: string
          email: string
          expires_at: string | null
          id: string
          name: string
          offered_at: string | null
          phone: string | null
          position: number | null
          session_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string | null
          id?: string
          name: string
          offered_at?: string | null
          phone?: string | null
          position?: number | null
          session_id: string
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string | null
          id?: string
          name?: string
          offered_at?: string | null
          phone?: string | null
          position?: number | null
          session_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "waitlist_entries_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "class_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      walkthrough_inquiries: {
        Row: {
          brokerage: string | null
          campaign: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          listing_location: string | null
          notes: string | null
          phone: string | null
          reference: string
          source_page: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brokerage?: string | null
          campaign?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          listing_location?: string | null
          notes?: string | null
          phone?: string | null
          reference: string
          source_page?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          brokerage?: string | null
          campaign?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          listing_location?: string | null
          notes?: string | null
          phone?: string | null
          reference?: string
          source_page?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      web_design_orders: {
        Row: {
          addons: NonNullable<Json>
          amount_cents: number
          business_description: string | null
          business_name: string
          campaign: string | null
          created_at: string
          currency: string
          email: string
          full_name: string
          has_assets: string | null
          id: string
          notes: string | null
          payment_status: string
          phone: string | null
          reference: string
          source_page: string | null
          status: string
          style_preference: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addons?: NonNullable<Json>
          amount_cents?: number
          business_description?: string | null
          business_name: string
          campaign?: string | null
          created_at?: string
          currency?: string
          email: string
          full_name: string
          has_assets?: string | null
          id?: string
          notes?: string | null
          payment_status?: string
          phone?: string | null
          reference: string
          source_page?: string | null
          status?: string
          style_preference?: string | null
          updated_at?: string
        }
        Update: {
          addons?: NonNullable<Json>
          amount_cents?: number
          business_description?: string | null
          business_name?: string
          campaign?: string | null
          created_at?: string
          currency?: string
          email?: string
          full_name?: string
          has_assets?: string | null
          id?: string
          notes?: string | null
          payment_status?: string
          phone?: string | null
          reference?: string
          source_page?: string | null
          status?: string
          style_preference?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "staff"],
    },
  },
} as const
