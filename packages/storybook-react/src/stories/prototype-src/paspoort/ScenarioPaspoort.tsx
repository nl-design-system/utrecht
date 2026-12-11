import React from 'react';
import { Heading1, Heading2, Paragraph } from '../../../../../component-library-react/src/index.js';
const ScenarioPaspoort: React.FC = () => {
  return (
    <>
      <Heading1>Het verhaal</Heading1>
      <Paragraph>
        Stel: je woont in Utrecht en gaat over drie maanden op vakantie naar het buitenland. Tijdens het inpakken van je
        reisdocumenten zie je dat je paspoort over een paar weken verloopt. Je moet dus op tijd een nieuw paspoort of
        een identiteitskaart aanvragen.
      </Paragraph>
      <Paragraph>
        Je weet nog niet precies hoe dat werkt. Moet je een afspraak maken? Wat moet je meenemen? En hoe lang duurt het
        voordat je je nieuwe document kunt ophalen? Je bezoekt de website van de gemeente Utrecht om dit uit te zoeken.
      </Paragraph>
      <Heading2>Instructie</Heading2>
      <Paragraph>
        Klik op de knop Start om naar de pagina over het aanvragen van een paspoort of identiteitskaart te gaan. Daarna
        vertellen we je de volgende stap.
      </Paragraph>
    </>
  );
};

export default ScenarioPaspoort;
