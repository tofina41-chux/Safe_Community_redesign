
import { useState } from 'react';

const initialSettings = {
  siteName: 'Safe Community Kenya',
  tagline: '',
  email: '',
  phone: '',
  address: '',
  websiteUrl: '',
  facebook: '',
  instagram: '',
  x: '',
  youtube: '',
  defaultLanguage: 'English',
  enabledLanguages: ['English', 'Kiswahili', 'French', 'German'],
  metaTitle: 'Safe Community Kenya',
  metaDescription: '',
  primaryColor: '#2698D1',
  secondaryColor: '#55A66D',
};

function SettingsSection({ title, description, children }) {
  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="settings-section-content">{children}</div>
    </section>
  );
}

function SettingsField({ label, hint, children }) {
  return (
    <div className="settings-field">
      <label>{label}</label>
      {children}
      {hint && <small>{hint}</small>}
    </div>
  );
}

export default function WebsiteSettingsAdmin() {
  const [settings, setSettings] = useState(initialSettings);
  const [saved, setSaved] = useState(false);

  const updateSetting = (field, value) => {
    setSettings((current) => ({ ...current, [field]: value }));
    setSaved(false);
  };

  const toggleLanguage = (language) => {
    setSettings((current) => {
      const exists = current.enabledLanguages.includes(language);

      return {
        ...current,
        enabledLanguages: exists
          ? current.enabledLanguages.filter((item) => item !== language)
          : [...current.enabledLanguages, language],
      };
    });
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  const handleReset = () => {
    setSettings(initialSettings);
    setSaved(false);
  };

  return (
    <div className="website-settings-page">
      <div className="settings-page-header">
        <div>
          <span className="settings-eyebrow">WEBSITE MANAGEMENT</span>
          <h1>Website Settings</h1>
          <p>
            Manage your organisation's website information, appearance and
            search visibility.
          </p>
        </div>

        <button
          type="button"
          className="settings-reset-button"
          onClick={handleReset}
        >
          Reset preview
        </button>
      </div>

      <div className="settings-preview-notice">
        <span className="settings-notice-icon">i</span>
        <div>
          <strong>Preview mode</strong>
          <p>
            Changes are currently held in this browser session only. Connect
            Supabase to save settings permanently and publish them to the
            website.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="website-settings-form">
        <SettingsSection
          title="General information"
          description="The basic identity and contact details displayed across your website."
        >
          <div className="settings-form-grid">
            <SettingsField label="Organisation / website name">
              <input
                value={settings.siteName}
                onChange={(e) => updateSetting('siteName', e.target.value)}
                placeholder="Enter organisation name"
              />
            </SettingsField>

            <SettingsField label="Tagline">
              <input
                value={settings.tagline}
                onChange={(e) => updateSetting('tagline', e.target.value)}
                placeholder="A short description of your organisation"
              />
            </SettingsField>

            <SettingsField label="Contact email">
              <input
                type="email"
                value={settings.email}
                onChange={(e) => updateSetting('email', e.target.value)}
                placeholder="Enter approved contact email"
              />
            </SettingsField>

            <SettingsField label="Contact phone">
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => updateSetting('phone', e.target.value)}
                placeholder="Enter approved phone number"
              />
            </SettingsField>

            <SettingsField label="Website address">
              <input
                value={settings.websiteUrl}
                onChange={(e) => updateSetting('websiteUrl', e.target.value)}
                placeholder="https://example.org"
              />
            </SettingsField>

            <SettingsField label="Physical address">
              <input
                value={settings.address}
                onChange={(e) => updateSetting('address', e.target.value)}
                placeholder="Enter organisation address"
              />
            </SettingsField>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Social media links"
          description="Add official social media pages so visitors can connect with your organisation."
        >
          <div className="settings-form-grid">
            <SettingsField label="Facebook page">
              <input
                value={settings.facebook}
                onChange={(e) => updateSetting('facebook', e.target.value)}
                placeholder="https://facebook.com/your-page"
              />
            </SettingsField>

            <SettingsField label="Instagram profile">
              <input
                value={settings.instagram}
                onChange={(e) => updateSetting('instagram', e.target.value)}
                placeholder="https://instagram.com/your-profile"
              />
            </SettingsField>

            <SettingsField label="X profile">
              <input
                value={settings.x}
                onChange={(e) => updateSetting('x', e.target.value)}
                placeholder="https://x.com/your-profile"
              />
            </SettingsField>

            <SettingsField label="YouTube channel">
              <input
                value={settings.youtube}
                onChange={(e) => updateSetting('youtube', e.target.value)}
                placeholder="https://youtube.com/@your-channel"
              />
            </SettingsField>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Branding and appearance"
          description="Manage the visual identity used throughout the website."
        >
          <div className="settings-branding-card">
            <div className="settings-logo-preview">
              <div className="settings-logo-placeholder">SC</div>
              <div>
                <strong>Organisation logo</strong>
                <p>Current website logo</p>
              </div>
            </div>
            <span className="settings-status-badge">Existing logo in use</span>
          </div>

          <div className="settings-form-grid settings-color-grid">
            <SettingsField
              label="Primary brand colour"
              hint="Used for primary buttons, links and highlights."
            >
              <div className="settings-color-control">
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(e) =>
                    updateSetting('primaryColor', e.target.value)
                  }
                />
                <span>{settings.primaryColor}</span>
              </div>
            </SettingsField>

            <SettingsField
              label="Secondary brand colour"
              hint="Used for supporting elements and accents."
            >
              <div className="settings-color-control">
                <input
                  type="color"
                  value={settings.secondaryColor}
                  onChange={(e) =>
                    updateSetting('secondaryColor', e.target.value)
                  }
                />
                <span>{settings.secondaryColor}</span>
              </div>
            </SettingsField>
          </div>

          <p className="settings-inline-note">
            Logo uploads and live theme updates will be connected when the
            media storage and website configuration are implemented.
          </p>
        </SettingsSection>

        <SettingsSection
          title="Language settings"
          description="Choose the default website language and the languages available to visitors."
        >
          <SettingsField label="Default website language">
            <select
              value={settings.defaultLanguage}
              onChange={(e) =>
                updateSetting('defaultLanguage', e.target.value)
              }
            >
              {['English', 'Kiswahili', 'French', 'German'].map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </SettingsField>

          <div className="settings-language-options">
            <strong>Available languages</strong>
            <p>Select the languages that visitors will be able to use.</p>

            <div className="settings-language-list">
              {['English', 'Kiswahili', 'French', 'German'].map((language) => (
                <label className="settings-language-option" key={language}>
                  <input
                    type="checkbox"
                    checked={settings.enabledLanguages.includes(language)}
                    disabled={language === settings.defaultLanguage}
                    onChange={() => toggleLanguage(language)}
                  />
                  <span>{language}</span>
                  {language === settings.defaultLanguage && (
                    <small>Default</small>
                  )}
                </label>
              ))}
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Search engine optimisation (SEO)"
          description="Control the basic information search engines may display for your website."
        >
          <div className="settings-form-grid">
            <SettingsField
              label="Homepage meta title"
              hint="Keep it clear and descriptive. Around 50–60 characters is a useful target."
            >
              <input
                value={settings.metaTitle}
                onChange={(e) => updateSetting('metaTitle', e.target.value)}
                placeholder="Enter homepage title"
                maxLength={70}
              />
              <span className="settings-character-count">
                {settings.metaTitle.length}/70 characters
              </span>
            </SettingsField>

            <SettingsField
              label="Meta description"
              hint="Summarise your organisation and its work in a short description."
            >
              <textarea
                rows={4}
                value={settings.metaDescription}
                onChange={(e) =>
                  updateSetting('metaDescription', e.target.value)
                }
                placeholder="Describe your organisation for search engine results..."
                maxLength={170}
              />
              <span className="settings-character-count">
                {settings.metaDescription.length}/170 characters
              </span>
            </SettingsField>
          </div>
        </SettingsSection>

        <div className="settings-save-area">
          {saved && (
            <span className="settings-saved-message">
              ✓ Preview changes saved in this session.
            </span>
          )}

          <button type="submit" className="settings-save-button">
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
