import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function About() {
  return (
    <PagePlaceholder
      title="About Us"
      purpose="Who we are, what we stand for and who leads the organisation."
      sections={[
        'Mission and vision',
        'Our story',
        'Board and leadership',
        'Partners',
      ]}
    />
  );
}