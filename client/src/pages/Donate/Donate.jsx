import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function Donate() {
  return (
    <PagePlaceholder
      title="Donations"
      purpose="Ways to support the organisation financially or with material gifts."
      sections={[
        'M-Pesa Paybill instructions (once verified)',
        'Link to the confirmed fundraising page',
        'Material donations',
      ]}
    />
  );
}