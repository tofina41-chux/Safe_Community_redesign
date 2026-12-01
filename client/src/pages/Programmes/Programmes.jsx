import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function Programmes() {
  return (
    <PagePlaceholder
      title="Programmes and Activities"
      purpose="The work the organisation carries out in communities."
      sections={[
        'Programme areas',
        'Current activities',
        'Upcoming events',
      ]}
    />
  );
}