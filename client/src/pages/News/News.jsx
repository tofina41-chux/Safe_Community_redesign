import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function News() {
  return (
    <PagePlaceholder
      title="News and Stories"
      purpose="Updates, announcements and stories from the field."
      sections={[
        'Latest news',
        'Stories',
        'Event announcements',
      ]}
    />
  );
}