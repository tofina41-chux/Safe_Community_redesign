import PagePlaceholder from '../../components/common/PagePlaceholder.jsx';

export default function Gallery() {
  return (
    <PagePlaceholder
      title="Gallery"
      purpose="Photographs and videos from the organisation's work."
      sections={[
        'Photo albums',
        'Videos',
      ]}
    />
  );
}