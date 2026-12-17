import { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Page, PageContent, Surface } from '../../../../component-library-react/src/index.js';
import '../prototype-src/index.css';
import Chatbot from '../prototype-src/contactformulier/Chatbot.js';
import FooterContact from '../prototype-src/contactformulier/FooterContactFormulier.js';
import AanvragenPaspoort from '../prototype-src/paspoort/AanvragenPaspoort.js';
import Breadcrumb from '../prototype-src/webpaginablokken/Breadcrumb.js';
import HoofdNavigatie from '../prototype-src/webpaginablokken/HoofdNavigatie.js';
import HulpEnContact from '../prototype-src/webpaginablokken/HulpEnContact.js';
import HulpEnContact2 from '../prototype-src/webpaginablokken/HulpEnContact2.js';
import KTO from '../prototype-src/webpaginablokken/KTO.js';
import PageHeaderWithSearch from '../prototype-src/webpaginablokken/PageHeaderWithSearch.js';
import '../styles.css';

const meta = {
  title: 'Prototypes/Paspoort/Pagina indeling/Aanvragen',
  id: 'paspoort-aanvragen',
  component: Page,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const One: Story = {
  render: (args: any) => {
    // State om te bepalen welke HulpEnContact component getoond wordt
    const [showHulpEnContact2, setShowHulpEnContact2] = useState(false);

    return (
      <Surface className="utrecht-custom-theme">
        <Page {...args}>
          <PageHeaderWithSearch />
          <HoofdNavigatie />
          <PageContent>
            <Breadcrumb
              items={[
                { label: 'Online loket', href: 'https://loket.digitaal.utrecht.nl/nl' },
                { label: 'Producten', href: 'https://loket.digitaal.utrecht.nl/nl/producten' },
              ]}
            />
            <main>
              <section>
                <AanvragenPaspoort />
                <br />
                <KTO />
              </section>
            </main>
          </PageContent>
          <FooterContact />
          <Chatbot />
        </Page>
      </Surface>
    );
  },
};
