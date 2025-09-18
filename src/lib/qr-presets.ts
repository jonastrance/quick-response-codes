import { Globe, User, Wifi, MessageSquare, Mail, Phone, MapPin, Calendar } from 'lucide-react';

export interface TemplateField {
  key: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'select' | 'textarea';
  placeholder: string;
  required: boolean;
  options?: string[];
}

export interface QRPreset {
  id: string;
  name: string;
  icon: any;
  description: string;
  fields: TemplateField[];
  generateText: (data: Record<string, string>) => string;
}

// Legacy alias for backward compatibility
export type PresetTemplate = QRPreset;

export const presetTemplates: Record<string, PresetTemplate> = {
  text: {
    id: 'text',
    name: 'Free Text',
    icon: MessageSquare,
    description: 'Any text or custom content',
    fields: [
      {
        key: 'text',
        label: 'Text Content',
        type: 'text',
        placeholder: 'Enter any text...',
        required: true,
      },
    ],
    generateText: (data) => data.text || '',
  },

  website: {
    id: 'website',
    name: 'Website URL',
    icon: Globe,
    description: 'Link to a website or webpage',
    fields: [
      {
        key: 'url',
        label: 'Website URL',
        type: 'url',
        placeholder: 'https://example.com',
        required: true,
      },
    ],
    generateText: (data) => {
      let url = data.url || '';
      if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }
      return url;
    },
  },

  vcard: {
    id: 'vcard',
    name: 'Business Card',
    icon: User,
    description: 'Contact information (vCard format)',
    fields: [
      {
        key: 'name',
        label: 'Full Name',
        type: 'text',
        placeholder: 'John Doe',
        required: true,
      },
      {
        key: 'title',
        label: 'Job Title',
        type: 'text',
        placeholder: 'Software Engineer',
        required: false,
      },
      {
        key: 'org',
        label: 'Organization',
        type: 'text',
        placeholder: 'Company Name',
        required: false,
      },
      {
        key: 'phone',
        label: 'Phone Number',
        type: 'tel',
        placeholder: '+1 (555) 123-4567',
        required: false,
      },
      {
        key: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'john@example.com',
        required: false,
      },
      {
        key: 'website',
        label: 'Website',
        type: 'url',
        placeholder: 'https://example.com',
        required: false,
      },
    ],
    generateText: (data) => {
      const lines = ['BEGIN:VCARD', 'VERSION:3.0'];
      
      if (data.name) lines.push(`FN:${data.name}`);
      if (data.title) lines.push(`TITLE:${data.title}`);
      if (data.org) lines.push(`ORG:${data.org}`);
      if (data.phone) lines.push(`TEL:${data.phone}`);
      if (data.email) lines.push(`EMAIL:${data.email}`);
      if (data.website) {
        let url = data.website;
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
          url = 'https://' + url;
        }
        lines.push(`URL:${url}`);
      }
      
      lines.push('END:VCARD');
      return lines.join('\n');
    },
  },

  wifi: {
    id: 'wifi',
    name: 'WiFi Network',
    icon: Wifi,
    description: 'WiFi connection details',
    fields: [
      {
        key: 'ssid',
        label: 'Network Name (SSID)',
        type: 'text',
        placeholder: 'MyWiFiNetwork',
        required: true,
      },
      {
        key: 'password',
        label: 'Password',
        type: 'text',
        placeholder: 'Enter WiFi password',
        required: false,
      },
      {
        key: 'security',
        label: 'Security Type',
        type: 'select',
        placeholder: 'Select security type',
        required: true,
        options: ['WPA', 'WEP', 'nopass'],
      },
      {
        key: 'hidden',
        label: 'Hidden Network',
        type: 'select',
        placeholder: 'Is network hidden?',
        required: false,
        options: ['false', 'true'],
      },
    ],
    generateText: (data) => {
      const security = data.security || 'WPA';
      const ssid = data.ssid || '';
      const password = data.password || '';
      const hidden = data.hidden === 'true' ? 'true' : 'false';
      
      return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden};;`;
    },
  },

  sms: {
    id: 'sms',
    name: 'SMS Message',
    icon: MessageSquare,
    description: 'Pre-filled SMS message',
    fields: [
      {
        key: 'phone',
        label: 'Phone Number',
        type: 'tel',
        placeholder: '+1 (555) 123-4567',
        required: true,
      },
      {
        key: 'message',
        label: 'Message',
        type: 'text',
        placeholder: 'Enter your message...',
        required: false,
      },
    ],
    generateText: (data) => {
      const phone = data.phone || '';
      const message = data.message || '';
      
      if (message) {
        return `sms:${phone}?body=${encodeURIComponent(message)}`;
      }
      return `sms:${phone}`;
    },
  },

  email: {
    id: 'email',
    name: 'Email',
    icon: Mail,
    description: 'Pre-filled email message',
    fields: [
      {
        key: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'recipient@example.com',
        required: true,
      },
      {
        key: 'subject',
        label: 'Subject',
        type: 'text',
        placeholder: 'Email subject...',
        required: false,
      },
      {
        key: 'body',
        label: 'Message',
        type: 'text',
        placeholder: 'Email message...',
        required: false,
      },
    ],
    generateText: (data) => {
      const email = data.email || '';
      const subject = data.subject || '';
      const body = data.body || '';
      
      const params = [];
      if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
      if (body) params.push(`body=${encodeURIComponent(body)}`);
      
      const queryString = params.length > 0 ? '?' + params.join('&') : '';
      return `mailto:${email}${queryString}`;
    },
  },

  phone: {
    id: 'phone',
    name: 'Phone Call',
    icon: Phone,
    description: 'Phone number for calling',
    fields: [
      {
        key: 'phone',
        label: 'Phone Number',
        type: 'tel',
        placeholder: '+1 (555) 123-4567',
        required: true,
      },
    ],
    generateText: (data) => {
      const phone = data.phone || '';
      return `tel:${phone}`;
    },
  },

  location: {
    id: 'location',
    name: 'Location',
    icon: MapPin,
    description: 'Geographic coordinates or address',
    fields: [
      {
        key: 'latitude',
        label: 'Latitude',
        type: 'text',
        placeholder: '40.7128',
        required: true,
      },
      {
        key: 'longitude',
        label: 'Longitude',
        type: 'text',
        placeholder: '-74.0060',
        required: true,
      },
      {
        key: 'label',
        label: 'Location Label',
        type: 'text',
        placeholder: 'New York City',
        required: false,
      },
    ],
    generateText: (data) => {
      const lat = data.latitude || '';
      const lng = data.longitude || '';
      const label = data.label || '';
      
      if (label) {
        return `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(label)})`;
      }
      return `geo:${lat},${lng}`;
    },
  },

  event: {
    id: 'event',
    name: 'Calendar Event',
    icon: Calendar,
    description: 'Calendar event details',
    fields: [
      {
        key: 'title',
        label: 'Event Title',
        type: 'text',
        placeholder: 'Meeting Title',
        required: true,
      },
      {
        key: 'start',
        label: 'Start Date/Time',
        type: 'text',
        placeholder: '20240101T120000Z',
        required: true,
      },
      {
        key: 'end',
        label: 'End Date/Time',
        type: 'text',
        placeholder: '20240101T130000Z',
        required: false,
      },
      {
        key: 'location',
        label: 'Location',
        type: 'text',
        placeholder: 'Conference Room A',
        required: false,
      },
      {
        key: 'description',
        label: 'Description',
        type: 'text',
        placeholder: 'Event description...',
        required: false,
      },
    ],
    generateText: (data) => {
      const lines = ['BEGIN:VEVENT'];
      
      if (data.title) lines.push(`SUMMARY:${data.title}`);
      if (data.start) lines.push(`DTSTART:${data.start}`);
      if (data.end) lines.push(`DTEND:${data.end}`);
      if (data.location) lines.push(`LOCATION:${data.location}`);
      if (data.description) lines.push(`DESCRIPTION:${data.description}`);
      
      lines.push('END:VEVENT');
      return lines.join('\n');
    },
  },

  social: {
    id: 'social',
    name: 'Social Media',
    icon: User,
    description: 'Link to your social media profile or page',
    fields: [
      {
        key: 'platform',
        label: 'Platform',
        type: 'select',
        placeholder: 'Choose platform',
        required: true,
        options: ['Instagram', 'Twitter/X', 'Facebook', 'LinkedIn', 'TikTok', 'YouTube', 'Other'],
      },
      {
        key: 'username',
        label: 'Username/Handle',
        type: 'text',
        placeholder: '@username or profile name',
        required: true,
      },
      {
        key: 'url',
        label: 'Profile URL (Optional)',
        type: 'url',
        placeholder: 'https://instagram.com/username',
        required: false,
      },
    ],
    generateText: (data) => {
      if (data.url) {
        return data.url;
      }
      
      const platform = data.platform?.toLowerCase();
      const username = data.username?.replace('@', '');
      
      switch (platform) {
        case 'instagram':
          return `https://instagram.com/${username}`;
        case 'twitter/x':
          return `https://x.com/${username}`;
        case 'facebook':
          return `https://facebook.com/${username}`;
        case 'linkedin':
          return `https://linkedin.com/in/${username}`;
        case 'tiktok':
          return `https://tiktok.com/@${username}`;
        case 'youtube':
          return `https://youtube.com/@${username}`;
        default:
          return data.username || '';
      }
    },
  },
};

// Export as array for easier iteration
export const QR_PRESETS: QRPreset[] = Object.values(presetTemplates);

export const getPresetTemplate = (id: string): PresetTemplate | null => {
  return presetTemplates[id] || null;
};

export const getAllPresetTemplates = (): PresetTemplate[] => {
  return Object.values(presetTemplates);
};

// Helper function to generate QR text from preset and data
export const generateQRText = (preset: QRPreset, data: Record<string, string>): string => {
  return preset.generateText(data);
};