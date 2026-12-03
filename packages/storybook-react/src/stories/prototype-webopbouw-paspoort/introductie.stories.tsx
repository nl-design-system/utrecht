import { Meta, StoryObj } from '@storybook/react-vite';
import { UtrechtIconArrow } from '@utrecht/web-component-library-react';
import React from 'react';
import {
  ButtonLink,
  Logo,
  LogoImage,
  Page,
  PageContent,
  PageHeader,
  Surface,
} from '../../../../component-library-react/src/index.js';
import '../prototype-src/index.css'; // Importeer stylesheet
import FooterContact from '../prototype-src/contactformulier/FooterContactFormulier.js'; // Importeer het footer-component
import IntroductiePaspoort from '../prototype-src/paspoort/IntroductiePaspoort.js'; // Importeer het introductie-component
import urls from '../prototype-src/variables.js';
import '../styles.css';

const meta = {
  title: 'Prototypes/Paspoort/Testpaginas/Introductie',
  id: 'paspoort-introductie',
  component: Page,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const One: Story = {
  render: (args: any) => (
    <Surface className="utrecht-custom-theme">
      <Page {...args}>
        <PageHeader>
          <Logo>
            <LogoImage />
          </Logo>
        </PageHeader>
        <PageContent>
          <main>
            <section>
              <IntroductiePaspoort />
              <br />
              <ButtonLink appearance="primary-action-button" href={urls.paspoortScenario}>
                Starten
                <UtrechtIconArrow />
              </ButtonLink>
            </section>
          </main>
        </PageContent>
        <FooterContact />
      </Page>
    </Surface>
  ),
};
