export type RolDb = 'admin' | 'profesor' | 'elev' | 'parinte' | 'scoala'

export type CursantRow = {
  id: string
  nume: string
  prenume: string
  email_parinte: string
  telefon_parinte: string | null
  username: string
  data_nastere: string | null
  data_inscriere: string
  activ: boolean
  created_at: string
  creat_de: string | null
  scoala_id?: string | null
  grupa_id?: string | null
  termeni_acceptati_la?: string | null
  termeni_versiune?: string | null
  termeni_confirmat_de?: string | null
}

export type ProfileRow = {
  id: string
  rol: RolDb
  cursant_id: string | null
  nume_afisat: string | null
  scoala_id?: string | null
  created_at: string
  termeni_acceptati_la?: string | null
  termeni_versiune?: string | null
  permisiuni?: Record<string, boolean> | null
}

export type InscriereRow = {
  id: string
  cursant_id: string
  curs_id: string
  modul_activ_id: string | null
  data_inscriere: string
  activ: boolean
  created_at: string
}

export type Database = {
  public: {
    Tables: {
      cursanti: {
        Row: CursantRow
        Insert: {
          id?: string
          nume: string
          prenume: string
          email_parinte: string
          telefon_parinte?: string | null
          username: string
          data_nastere?: string | null
          data_inscriere?: string
          activ?: boolean
          created_at?: string
          creat_de?: string | null
          scoala_id?: string | null
          grupa_id?: string | null
          termeni_acceptati_la?: string | null
          termeni_versiune?: string | null
          termeni_confirmat_de?: string | null
                }
        Update: Partial<Database['public']['Tables']['cursanti']['Insert']>
        Relationships: []
      }
      profile: {
        Row: ProfileRow
        Insert: {
          id: string
          rol: RolDb
          cursant_id?: string | null
          nume_afisat?: string | null
          scoala_id?: string | null
          created_at?: string
          termeni_acceptati_la?: string | null
          termeni_versiune?: string | null
          permisiuni?: Record<string, boolean> | null
        }
        Update: Partial<Omit<Database['public']['Tables']['profile']['Insert'], 'id'>>
        Relationships: []
      }
      scoli: {
        Row: {
          id: string
          nume: string
          created_at: string
          mod_facturare: 'atelier' | 'plan'
          plan_din: string | null
          inghet_manual_luna: string | null
          pauza_cursuri: boolean
          pauza_cursuri_la: string | null
        }
        Insert: {
          id?: string
          nume: string
          created_at?: string
          mod_facturare?: 'atelier' | 'plan'
          plan_din?: string | null
          inghet_manual_luna?: string | null
          pauza_cursuri?: boolean
          pauza_cursuri_la?: string | null
        }
        Update: Partial<Database['public']['Tables']['scoli']['Insert']>
        Relationships: []
      }
      scoli_luni_plan: {
        Row: {
          id: string
          scoala_id: string
          an: number
          luna: number
          data_inghet: string
          copii: number
          net: number
          tva: number
          total: number
          stare: 'scadenta' | 'platita'
          plata_data: string | null
          plata_suma: number | null
          plata_metoda: 'cash' | 'transfer' | 'card' | null
          created_at: string
        }
        Insert: {
          id?: string
          scoala_id: string
          an: number
          luna: number
          data_inghet: string
          copii: number
          net: number
          tva: number
          total: number
          stare?: 'scadenta' | 'platita'
          plata_data?: string | null
          plata_suma?: number | null
          plata_metoda?: 'cash' | 'transfer' | 'card' | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['scoli_luni_plan']['Insert']>
        Relationships: []
      }
      grupe: {
        Row: {
          id: string
          scoala_id: string
          nume: string
          profesor_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          scoala_id: string
          nume: string
          profesor_id?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['grupe']['Insert']>
        Relationships: []
      }
      cereri_contact: {
        Row: {
          id: string
          nume: string
          email: string
          telefon: string
          mesaj: string
          termeni_acceptati: boolean
          termeni_versiune: string
          status: 'noua' | 'contactata' | 'inscris' | 'refuzata'
          citita: boolean
          created_at: string
        }
        Insert: {
          id?: string
          nume: string
          email: string
          telefon: string
          mesaj: string
          termeni_acceptati: boolean
          termeni_versiune: string
          status?: 'noua' | 'contactata' | 'inscris' | 'refuzata'
          citita?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['cereri_contact']['Insert']>
        Relationships: []
      }
      feedback: {
        Row: {
          id: string
          user_id: string
          rol: 'parinte' | 'elev'
          autor_nume: string
          cursant_id: string | null
          mesaj: string
          citit: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          rol: 'parinte' | 'elev'
          autor_nume?: string
          cursant_id?: string | null
          mesaj: string
          citit?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['feedback']['Insert']>
        Relationships: []
      }
      parinte_cursanti: {
        Row: {
          parinte_id: string
          cursant_id: string
          created_at: string
        }
        Insert: {
          parinte_id: string
          cursant_id: string
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['parinte_cursanti']['Insert']>
        Relationships: []
      }
      cursanti_pin: {
        Row: {
          cursant_id: string
          pin: string
          actualizat_la: string
          auth_parola?: string | null
        }
        Insert: {
          cursant_id: string
          pin: string
          actualizat_la?: string
          auth_parola?: string | null
        }
        Update: Partial<Database['public']['Tables']['cursanti_pin']['Insert']>
        Relationships: []
      }
      login_incercari: {
        Row: {
          cheie: string
          incercari: number
          fereastra_inceput: string
        }
        Insert: {
          cheie: string
          incercari?: number
          fereastra_inceput?: string
        }
        Update: Partial<Database['public']['Tables']['login_incercari']['Insert']>
        Relationships: []
      }
      profesor_cursanti: {
        Row: {
          profesor_id: string
          cursant_id: string
          created_at: string
        }
        Insert: {
          profesor_id: string
          cursant_id: string
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['profesor_cursanti']['Insert']>
        Relationships: []
      }
      inscrieri: {
        Row: InscriereRow
        Insert: {
          id?: string
          cursant_id: string
          curs_id: string
          modul_activ_id?: string | null
          data_inscriere?: string
          activ?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['inscrieri']['Insert']>
        Relationships: []
      }
      abonamente: {
        Row: {
          id: string
          cursant_id: string
          tip: 'lunar' | 'pachet'
          sedinte_incluse: number
          pret: number
          data_start: string
          data_sfarsit: string | null
          activ: boolean
          created_at: string
        }
        Insert: {
          id?: string
          cursant_id: string
          tip: 'lunar' | 'pachet'
          sedinte_incluse: number
          pret: number
          data_start: string
          data_sfarsit?: string | null
          activ?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['abonamente']['Insert']>
        Relationships: []
      }
      sedinte: {
        Row: {
          id: string
          cursant_id: string
          abonament_id: string | null
          lectie_id: string | null
          data: string
          prezent: boolean
          consuma_sedinta: boolean
          nota: string | null
          creat_de: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cursant_id: string
          abonament_id: string | null
          lectie_id?: string | null
          data?: string
          prezent?: boolean
          consuma_sedinta?: boolean
          nota?: string | null
          creat_de?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['sedinte']['Insert']>
        Relationships: []
      }
      plati: {
        Row: {
          id: string
          cursant_id: string
          abonament_id: string | null
          suma: number
          data_plata: string
          metoda: 'cash' | 'transfer' | 'card'
          nota: string | null
          creat_de: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cursant_id: string
          abonament_id?: string | null
          suma: number
          data_plata?: string
          metoda: 'cash' | 'transfer' | 'card'
          nota?: string | null
          creat_de?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['plati']['Insert']>
        Relationships: []
      }
      acces_autodidact: {
        Row: {
          id: string
          cursant_id: string
          modul_id: string
          curs_id: string
          pret: number
          data_start: string
          data_sfarsit: string
          plata_id: string | null
          creat_de: string | null
          created_at: string
          gratuit: boolean
          motiv: string | null
        }
        Insert: {
          id?: string
          cursant_id: string
          modul_id: string
          curs_id: string
          pret: number
          data_start: string
          data_sfarsit: string
          plata_id?: string | null
          creat_de?: string | null
          created_at?: string
          gratuit?: boolean
          motiv?: string | null
        }
        Update: Partial<Database['public']['Tables']['acces_autodidact']['Insert']>
        Relationships: []
      }
      progres: {
        Row: {
          id: string
          cursant_id: string
          lectie_id: string
          bifat: boolean
          data_bifat: string | null
          bifat_de: string | null
          sedinta_id: string | null
          consum_sedinta_aplicat: boolean
          nota_profesor: string | null
          created_at: string
        }
        Insert: {
          id?: string
          cursant_id: string
          lectie_id: string
          bifat?: boolean
          data_bifat?: string | null
          bifat_de?: string | null
          sedinta_id?: string | null
          consum_sedinta_aplicat?: boolean
          nota_profesor?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['progres']['Insert']>
        Relationships: []
      }
      notificari_email: {
        Row: {
          id: string
          cursant_id: string
          tip: 'sedinte_epuizate' | 'autodidact_expira'
          email_catre: string
          sedinte_ramase: number
          acces_id: string | null
          trimis_la: string
          created_at: string
        }
        Insert: {
          id?: string
          cursant_id: string
          tip: 'sedinte_epuizate' | 'autodidact_expira'
          email_catre: string
          sedinte_ramase: number
          acces_id?: string | null
          trimis_la?: string
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['notificari_email']['Insert']>
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: {
      sedinte_ramase: { Args: { p_abonament_id: string }; Returns: number }
      jwt_rol: { Args: Record<string, never>; Returns: string }
      is_staff: { Args: Record<string, never>; Returns: boolean }
      is_admin: { Args: Record<string, never>; Returns: boolean }
      is_profesor_al: { Args: { p_cursant_id: string }; Returns: boolean }
      is_parinte_al: { Args: { p_cursant_id: string }; Returns: boolean }
      elev_cursant_id: { Args: Record<string, never>; Returns: string }
      is_scoala: { Args: Record<string, never>; Returns: boolean }
      scoala_id_curenta: { Args: Record<string, never>; Returns: string }
      is_scoala_a_copilului: { Args: { p_cursant_id: string }; Returns: boolean }
      plata_este_autodidact: { Args: { p_plata_id: string }; Returns: boolean }
      scoala_muta_copil_in_grupa: {
        Args: { p_scoala_id: string; p_cursant_id: string; p_grupa_id: string }
        Returns: undefined
      }
      profesor_vede_profil: { Args: { p_profile_id: string }; Returns: boolean }
    }
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
