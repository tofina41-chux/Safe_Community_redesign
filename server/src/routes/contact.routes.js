
import { Router } from 'express';

const router = Router();

const allowedCategories = [
  'general',
  'volunteering',
  'internship',
  'partnership',
  'donations',
  'programmes',
  'other',
];

router.post('/', async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      phone,
      category,
      subject,
      message,
    } = req.body ?? {};

    // Required-field validation
    if (
      !fullName?.trim() ||
      !email?.trim() ||
      !category ||
      !subject?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required fields.',
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid enquiry category.',
      });
    }

    if (
      fullName.trim().length > 120 ||
      cleanEmail.length > 254 ||
      subject.trim().length > 180 ||
      message.trim().length > 5000 ||
      (phone && phone.trim().length > 30)
    ) {
      return res.status(400).json({
        success: false,
        message: 'One or more fields exceed the allowed length.',
      });
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      throw new Error('Supabase server configuration is missing.');
    }

    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_enquiries`,
      {
        method: 'POST',
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: cleanEmail,
          phone: phone?.trim() || null,
          category,
          subject: subject.trim(),
          message: message.trim(),
          status: 'new',
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Contact enquiry storage failed:', errorText);

      throw new Error('Unable to save the enquiry.');
    }

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully.',
    });
  } catch (error) {
    next(error);
  }
});

export default router;
