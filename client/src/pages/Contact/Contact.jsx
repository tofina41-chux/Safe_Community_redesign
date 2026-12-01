import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function Contact() {
  return (
    <PagePlaceholder
      title="Contact Us"
      purpose="How to reach the organisation."
      sections={[
        'Verified contact details',
        'Contact form (later phase)',
        'Location',
      ]}
    />
  );
}