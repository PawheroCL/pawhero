-- Pawhero Database Schema
-- Run this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE user_role AS ENUM ('adopter', 'shelter_admin');
CREATE TYPE pet_type AS ENUM ('dog', 'cat', 'other');
CREATE TYPE pet_size AS ENUM ('small', 'medium', 'large');
CREATE TYPE pet_gender AS ENUM ('male', 'female');
CREATE TYPE pet_status AS ENUM ('available', 'pending', 'adopted', 'not_available');
CREATE TYPE application_status AS ENUM ('pending', 'approved', 'rejected', 'completed');
CREATE TYPE notification_type AS ENUM ('application_update', 'new_match', 'general');

-- Create profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'adopter',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create shelters table
CREATE TABLE IF NOT EXISTS public.shelters (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    email TEXT NOT NULL,
    phone TEXT,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    region TEXT NOT NULL,
    website TEXT,
    logo_url TEXT,
    verified BOOLEAN DEFAULT FALSE,
    admin_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create pets table
CREATE TABLE IF NOT EXISTS public.pets (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    type pet_type NOT NULL,
    breed TEXT,
    age_months INTEGER NOT NULL CHECK (age_months > 0),
    size pet_size NOT NULL,
    gender pet_gender NOT NULL,
    description TEXT NOT NULL,
    personality_traits TEXT[] DEFAULT '{}',
    health_info TEXT,
    is_vaccinated BOOLEAN DEFAULT FALSE,
    is_sterilized BOOLEAN DEFAULT FALSE,
    adoption_fee DECIMAL(10,2),
    status pet_status DEFAULT 'available',
    shelter_id UUID REFERENCES public.shelters(id) ON DELETE CASCADE NOT NULL,
    primary_image_url TEXT,
    image_urls TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create adoption_applications table
CREATE TABLE IF NOT EXISTS public.adoption_applications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE NOT NULL,
    applicant_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    status application_status DEFAULT 'pending',
    application_data JSONB NOT NULL DEFAULT '{}',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(pet_id, applicant_id) -- Prevent duplicate applications
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS public.favorites (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    pet_id UUID REFERENCES public.pets(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, pet_id) -- Prevent duplicate favorites
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type notification_type NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    data JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_pets_shelter_id ON public.pets(shelter_id);
CREATE INDEX IF NOT EXISTS idx_pets_status ON public.pets(status);
CREATE INDEX IF NOT EXISTS idx_pets_type ON public.pets(type);
CREATE INDEX IF NOT EXISTS idx_pets_location ON public.pets(shelter_id) WHERE status = 'available';
CREATE INDEX IF NOT EXISTS idx_applications_pet_id ON public.adoption_applications(pet_id);
CREATE INDEX IF NOT EXISTS idx_applications_applicant_id ON public.adoption_applications(applicant_id);
CREATE INDEX IF NOT EXISTS idx_applications_status ON public.adoption_applications(status);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON public.favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON public.notifications(read);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_shelters_updated_at BEFORE UPDATE ON public.shelters
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pets_updated_at BEFORE UPDATE ON public.pets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON public.adoption_applications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shelters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adoption_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Shelters policies
CREATE POLICY "Shelters are viewable by everyone" ON public.shelters FOR SELECT USING (true);
CREATE POLICY "Shelter admins can insert shelters" ON public.shelters FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'shelter_admin')
);
CREATE POLICY "Shelter admins can update their own shelters" ON public.shelters FOR UPDATE USING (admin_id = auth.uid());

-- Pets policies
CREATE POLICY "Pets are viewable by everyone" ON public.pets FOR SELECT USING (true);
CREATE POLICY "Shelter admins can insert pets for their shelters" ON public.pets FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.shelters WHERE id = shelter_id AND admin_id = auth.uid())
);
CREATE POLICY "Shelter admins can update pets in their shelters" ON public.pets FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.shelters WHERE id = shelter_id AND admin_id = auth.uid())
);
CREATE POLICY "Shelter admins can delete pets in their shelters" ON public.pets FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.shelters WHERE id = shelter_id AND admin_id = auth.uid())
);

-- Adoption applications policies
CREATE POLICY "Applications are viewable by applicant and shelter admin" ON public.adoption_applications FOR SELECT USING (
    applicant_id = auth.uid() OR
    EXISTS (SELECT 1 FROM public.pets p JOIN public.shelters s ON p.shelter_id = s.id WHERE p.id = pet_id AND s.admin_id = auth.uid())
);
CREATE POLICY "Authenticated users can create applications" ON public.adoption_applications FOR INSERT WITH CHECK (
    auth.uid() = applicant_id AND auth.uid() IS NOT NULL
);
CREATE POLICY "Shelter admins can update applications for their pets" ON public.adoption_applications FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.pets p JOIN public.shelters s ON p.shelter_id = s.id WHERE p.id = pet_id AND s.admin_id = auth.uid())
);

-- Favorites policies
CREATE POLICY "Users can view their own favorites" ON public.favorites FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can insert their own favorites" ON public.favorites FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users can delete their own favorites" ON public.favorites FOR DELETE USING (user_id = auth.uid());

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON public.notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "System can insert notifications" ON public.notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update their own notifications" ON public.notifications FOR UPDATE USING (user_id = auth.uid());

-- Functions for common operations

-- Function to create a user profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile on user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to create notification when application status changes
CREATE OR REPLACE FUNCTION public.notify_application_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO public.notifications (user_id, title, message, type, data)
        VALUES (
            NEW.applicant_id,
            'Estado de solicitud actualizado',
            CASE NEW.status
                WHEN 'approved' THEN 'Tu solicitud de adopción ha sido aprobada! 🎉'
                WHEN 'rejected' THEN 'Tu solicitud de adopción no fue aprobada esta vez'
                WHEN 'completed' THEN 'Felicidades! La adopción ha sido completada! 🐾'
                ELSE 'Tu solicitud de adopción ha sido actualizada'
            END,
            'application_update',
            json_build_object(
                'application_id', NEW.id,
                'pet_id', NEW.pet_id,
                'old_status', OLD.status,
                'new_status', NEW.status
            )
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for application status change notifications
CREATE OR REPLACE TRIGGER on_application_status_change
    AFTER UPDATE ON public.adoption_applications
    FOR EACH ROW EXECUTE FUNCTION public.notify_application_status_change();

-- Function to get pets with shelter info (for efficient queries)
CREATE OR REPLACE FUNCTION get_pets_with_shelter_info(
    limit_count INTEGER DEFAULT 20,
    offset_count INTEGER DEFAULT 0,
    pet_type_filter pet_type DEFAULT NULL,
    city_filter TEXT DEFAULT NULL,
    status_filter pet_status DEFAULT 'available'
)
RETURNS TABLE (
    pet_id UUID,
    pet_name TEXT,
    pet_type pet_type,
    breed TEXT,
    age_months INTEGER,
    size pet_size,
    gender pet_gender,
    description TEXT,
    personality_traits TEXT[],
    is_vaccinated BOOLEAN,
    is_sterilized BOOLEAN,
    adoption_fee DECIMAL,
    status pet_status,
    primary_image_url TEXT,
    image_urls TEXT[],
    shelter_name TEXT,
    shelter_city TEXT,
    shelter_region TEXT,
    created_at TIMESTAMPTZ
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        p.id,
        p.name,
        p.type,
        p.breed,
        p.age_months,
        p.size,
        p.gender,
        p.description,
        p.personality_traits,
        p.is_vaccinated,
        p.is_sterilized,
        p.adoption_fee,
        p.status,
        p.primary_image_url,
        p.image_urls,
        s.name,
        s.city,
        s.region,
        p.created_at
    FROM public.pets p
    JOIN public.shelters s ON p.shelter_id = s.id
    WHERE
        (pet_type_filter IS NULL OR p.type = pet_type_filter) AND
        (city_filter IS NULL OR s.city ILIKE '%' || city_filter || '%') AND
        (status_filter IS NULL OR p.status = status_filter)
    ORDER BY p.created_at DESC
    LIMIT limit_count
    OFFSET offset_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;