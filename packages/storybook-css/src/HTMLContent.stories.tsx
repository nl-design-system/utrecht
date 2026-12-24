/* @license CC0-1.0 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { HTMLContent } from '@utrecht/component-library-react';
import readme from '@utrecht/html-content-css/README.md?raw';
import clsx from 'clsx';
import React, { CSSProperties, PropsWithChildren } from 'react';

const meta = {
  title: 'CSS Component/HTML Content',
  id: 'css-html-content',
  component: HTMLContent,
  parameters: {
    docs: {
      description: {
        component: readme,
      },
    },
  },
} satisfies Meta<typeof HTMLContent>;

export default meta;

type Story = StoryObj<typeof meta>;

// The Utrecht theme sets these margins to `0`. With a value, the screenshot also changes when their rules break.
const visibleMargins = {
  '--utrecht-figure-margin-block-end': '1rem',
  '--utrecht-figure-margin-block-start': '1rem',
  '--utrecht-heading-6-margin-block-end': '1rem',
  '--utrecht-heading-6-margin-block-start': '1rem',
  '--utrecht-ordered-list-margin-block-start': '1rem',
  '--utrecht-paragraph-margin-block-end': '1rem',
  '--utrecht-table-margin-block-end': '1rem',
  '--utrecht-unordered-list-margin-block-end': '1rem',
} as CSSProperties;

interface BlockProps {
  marginTrim?: boolean;
}

// The dashed outline shows the edges of the container, `flow-root` keeps the margins inside it.
const Block = ({ children, marginTrim }: PropsWithChildren<BlockProps>) => (
  <HTMLContent
    className={clsx(marginTrim && 'utrecht-html--margin-trim')}
    style={{ display: 'flow-root', outline: '1px dashed' }}
  >
    {children}
  </HTMLContent>
);

const Examples = ({ marginTrim }: BlockProps) => (
  <div style={{ ...visibleMargins, display: 'grid', gap: '2rem' }}>
    <Block marginTrim={marginTrim}>
      <h2>Paspoort aanvragen</h2>
      <p>Neem je oude paspoort en een pasfoto mee.</p>
      <ol>
        <li>Maak een afspraak</li>
        <li>Kom naar het stadskantoor</li>
      </ol>
      <p>Je krijgt je paspoort na vijf werkdagen.</p>
    </Block>
    <Block marginTrim={marginTrim}>
      <ul>
        <li>
          Met je pinpas
          <ul>
            <li>Ook contactloos</li>
          </ul>
        </li>
        <li>Met contant geld</li>
      </ul>
    </Block>
    <Block marginTrim={marginTrim}>
      <blockquote>
        <p>Utrecht is van iedereen.</p>
      </blockquote>
    </Block>
    <Block marginTrim={marginTrim}>
      <figure>
        <table>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Prijs</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Uittreksel</td>
              <td>€ 12,50</td>
            </tr>
          </tbody>
        </table>
        <figcaption>Tarieven 2026</figcaption>
      </figure>
    </Block>
    <Block marginTrim={marginTrim}>
      <pre>
        <code>3511 AB Utrecht</code>
      </pre>
      <hr />
    </Block>
    <Block marginTrim={marginTrim}>
      <h1>Kop van niveau 1</h1>
    </Block>
    <Block marginTrim={marginTrim}>
      <h3>Kop van niveau 3</h3>
      <h4>Kop van niveau 4</h4>
    </Block>
    <Block marginTrim={marginTrim}>
      <h5>Kop van niveau 5</h5>
      <h6>Kop van niveau 6</h6>
    </Block>
  </div>
);

export const Default: Story = {
  name: 'Zonder margin trim',
  parameters: {
    docs: {
      description: {
        story:
          'Zonder `utrecht-html--margin-trim` houden het eerste en het laatste element hun margins. De stippellijn toont de randen van elk blok.',
      },
    },
  },
  render: () => <Examples />,
};

export const MarginTrim: Story = {
  name: 'Met margin trim',
  parameters: {
    docs: {
      description: {
        story:
          'Met `utrecht-html--margin-trim` heeft het eerste element geen margin aan de bovenkant en het laatste element geen margin aan de onderkant. Dat geldt ook voor geneste elementen, zoals de paragraaf in een citaat en de sublijst. De stippellijn toont de randen van elk blok.',
      },
    },
  },
  render: () => <Examples marginTrim />,
};
