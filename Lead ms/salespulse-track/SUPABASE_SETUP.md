# Supabase Setup Instructions

This Lead Management System requires a Supabase backend. Follow these steps to set up your database:

## 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

## 2. Database Schema

Run the following SQL in your Supabase SQL editor:

```sql
-- Enable RLS (Row Level Security)
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create leads table
CREATE TABLE public.leads (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    first_name text NOT NULL,
    last_name text NOT NULL,
    email text UNIQUE NOT NULL,
    phone text,
    company text,
    city text,
    state text,
    source text NOT NULL CHECK (source IN ('website', 'facebook_ads', 'google_ads', 'referral', 'events', 'other')),
    status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'lost', 'won')),
    score integer NOT NULL DEFAULT 0 CHECK (score >= 0 AND score <= 100),
    lead_value numeric,
    last_activity_at timestamptz,
    is_qualified boolean NOT NULL DEFAULT false,
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Enable RLS on leads table
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Create policies for leads table
CREATE POLICY "Users can only see their own leads" ON public.leads
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own leads" ON public.leads
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own leads" ON public.leads
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own leads" ON public.leads
    FOR DELETE USING (auth.uid() = user_id);

-- Create trigger to automatically set user_id and updated_at
CREATE OR REPLACE FUNCTION public.handle_new_lead()
RETURNS trigger AS $$
BEGIN
    NEW.user_id = auth.uid();
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_lead_created
    BEFORE INSERT ON public.leads
    FOR EACH ROW EXECUTE PROCEDURE public.handle_new_lead();

CREATE OR REPLACE FUNCTION public.handle_updated_lead()
RETURNS trigger AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_lead_updated
    BEFORE UPDATE ON public.leads
    FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_lead();

-- Insert sample data (optional)
INSERT INTO public.leads (
    first_name, last_name, email, phone, company, city, state, 
    source, status, score, lead_value, is_qualified
) VALUES 
('John', 'Doe', 'john.doe@example.com', '555-0101', 'Acme Corp', 'New York', 'NY', 'website', 'new', 75, 5000, false),
('Jane', 'Smith', 'jane.smith@techco.com', '555-0102', 'TechCo', 'San Francisco', 'CA', 'google_ads', 'contacted', 85, 12000, true),
('Mike', 'Johnson', 'mike.j@startup.com', '555-0103', 'StartUp Inc', 'Austin', 'TX', 'referral', 'qualified', 90, 25000, true),
('Sarah', 'Wilson', 'sarah@consulting.com', '555-0104', 'Wilson Consulting', 'Chicago', 'IL', 'facebook_ads', 'won', 95, 15000, true),
('David', 'Brown', 'david.brown@enterprise.com', '555-0105', 'Enterprise Solutions', 'Boston', 'MA', 'events', 'lost', 60, 8000, false);
```

## 3. Environment Setup

1. Copy `.env.example` to `.env`
2. Add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Authentication Setup

The authentication is already configured to work with Supabase Auth. Users can register and login using email/password.

## 5. Features Included

- ✅ JWT Authentication with httpOnly cookies
- ✅ CRUD operations for leads
- ✅ Server-side pagination and filtering
- ✅ Row Level Security (RLS)
- ✅ Responsive design
- ✅ Real-time updates
- ✅ Professional UI with Tailwind CSS

## 6. Deployment

For deployment:
1. Deploy to Vercel, Netlify, or similar
2. Add environment variables in your deployment platform
3. Ensure your Supabase project is accessible from your domain