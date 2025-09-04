import React from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

const TestT = () => {
  return (
    <div className="row mx-3 shadow my-5 bg-info">
    <Tabs>
      {/* Barre contenant les onglets */}
      <TabList>
        <Tab>Informations générales</Tab>
        <Tab>Informations financières</Tab>
        <Tab>Gallerie d'image</Tab>
        <Tab>Octrois sur ce matériel</Tab>
        <Tab>Inventaires sur ce matériel</Tab>
      </TabList>

      {/* Contenu des onglets */}
      <TabPanel>
        <h2>Contenu du premier onglet</h2>
        <p>Voici quelques informations sur l'onglet 1.</p>
      </TabPanel>
      <TabPanel>
        <h2>Contenu du deuxième onglet</h2>
        <p>Du texte différent pour l'onglet 2.</p>
      </TabPanel>
      <TabPanel>
        <h2>Contenu du troisième onglet</h2>
        <p>Ceci est l'onglet 3.</p>
      </TabPanel>
      
    </Tabs>
    </div>
  );
};

export default TestT;
