import { useEffect } from 'react';

interface SchemaMarkupProps {
  type?: 'WebApplication' | 'SoftwareApplication';
  name?: string;
  description?: string;
  url?: string;
  applicationCategory?: string;
  operatingSystem?: string;
}

const SchemaMarkup: React.FC<SchemaMarkupProps> = ({
  type = 'WebApplication',
  name = 'QR Code Generator',
  description = 'Create professional QR codes with custom styling, logos, and multiple formats. Perfect for businesses, marketing, and personal use.',
  url = 'https://quickresponse.codes',
  applicationCategory = 'BusinessApplication',
  operatingSystem = 'Any'
}) => {
  useEffect(() => {
    const schemaData = {
      '@context': 'https://schema.org',
      '@type': type,
      'name': name,
      'description': description,
      'url': url,
      'applicationCategory': applicationCategory,
      'operatingSystem': operatingSystem,
      'offers': {
        '@type': 'Offer',
        'price': '0',
        'priceCurrency': 'USD'
      },
      'author': {
        '@type': 'Organization',
        'name': 'QuickResponse.codes'
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.8',
        'ratingCount': '150'
      },
      'featureList': [
        'Custom QR Code Generation',
        'Logo Integration',
        'Multiple Export Formats',
        'Color Customization',
        'Error Correction Levels',
        'Batch Processing',
        'Mobile Responsive'
      ]
    };

    // Remove existing schema markup
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Add new schema markup
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      // Cleanup on unmount
      const scriptToRemove = document.querySelector('script[type="application/ld+json"]');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [type, name, description, url, applicationCategory, operatingSystem]);

  return null;
};

export default SchemaMarkup;