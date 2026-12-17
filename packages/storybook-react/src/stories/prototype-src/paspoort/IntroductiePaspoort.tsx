import React from 'react';
import {
  Heading1,
  Paragraph,
  UnorderedList,
  UnorderedListItem,
} from '../../../../../component-library-react/src/index.js';
const IntroductiePaspoort: React.FC = () => {
  return (
    <>
      <Heading1>Een paspoort of identiteitskaart aanvragen</Heading1>
      <Paragraph>
        Dank je wel dat je ons wilt helpen met onze test! In deze test vragen we je om via de website van de gemeente
        uit te zoeken hoe je een paspoort of identiteitskaart aanvraagt. Een paar belangrijke dingen voordat je begint:
      </Paragraph>
      <UnorderedList>
        <UnorderedListItem>Je kunt geen fouten maken. Wij testen het product werkt, niet jou.</UnorderedListItem>
        <UnorderedListItem>
          Vertel hardop wat je doet. Zeg wat je ziet, wat je denkt en wat je wilt doen.
        </UnorderedListItem>
        <UnorderedListItem>
          Ik mag je niet helpen tijdens de test. We willen zien hoe jij het zelf doet.
        </UnorderedListItem>
      </UnorderedList>
    </>
  );
};

export default IntroductiePaspoort;
