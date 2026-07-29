-- Script to create placement_resources table for Aarambh Placement Repository
CREATE TABLE IF NOT EXISTS public.placement_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  resource_type TEXT NOT NULL DEFAULT 'PDF',
  category TEXT NOT NULL DEFAULT 'Aptitude Material',
  company_id UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  company_name TEXT,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  file_url TEXT,
  external_url TEXT,
  storage_path TEXT,
  subject TEXT,
  difficulty TEXT NOT NULL DEFAULT 'Medium',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  downloads INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_placement_resources_category ON public.placement_resources(category);
CREATE INDEX IF NOT EXISTS idx_placement_resources_company ON public.placement_resources(company_name);
CREATE INDEX IF NOT EXISTS idx_placement_resources_featured ON public.placement_resources(is_featured);
CREATE INDEX IF NOT EXISTS idx_placement_resources_downloads ON public.placement_resources(downloads);

-- Storage bucket creation (reference)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('placement-resources', 'placement-resources', true) ON CONFLICT DO NOTHING;
