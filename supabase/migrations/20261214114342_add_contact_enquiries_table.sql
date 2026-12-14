
CREATE TABLE public.contact_enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(254) NOT NULL,
    phone VARCHAR(30),
    category VARCHAR(30) NOT NULL,
    subject VARCHAR(180) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT contact_enquiries_category_check
        CHECK (category IN (
            'general', 'volunteering', 'internship',
            'partnership', 'donations', 'programmes', 'other'
        )),
    CONSTRAINT contact_enquiries_status_check
        CHECK (status IN ('new', 'in_review', 'responded', 'closed'))
);

ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.contact_enquiries FROM anon;
REVOKE ALL ON TABLE public.contact_enquiries FROM authenticated;

GRANT ALL ON TABLE public.contact_enquiries TO service_role;

CREATE INDEX idx_contact_enquiries_created_at
ON public.contact_enquiries (created_at DESC);

CREATE INDEX idx_contact_enquiries_status
ON public.contact_enquiries (status);

