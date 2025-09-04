import React, { useEffect, useState } from 'react'
import api from '../../../services/api';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import ListAllLabel from '../../../components/ui/ListAllLabel';
import { useLocation, useNavigate } from 'react-router-dom';
import ListAllImage from '../../../components/ui/ListAllImage';


const keyLabelOptions = [
  {key:"material_status",label:"Statut du matériel	"},
  {key:"material_state",label:"Etat du matériel	"},
  {key:"material_label",label:"Etiquête du matériel	"},
  {key:"material_description",label:"Description sommaire du matériel	"},
  {key:"inventory_date",label:"Date de réalisation	"},
  {key:"material_model",label:"Nature du matériel	"},
  {key:"observation",label:"Observation sur le matériel	"},
  {key:"material_acquiry_date",label:"Date d'acquisition du matériel"},
  {key:"material_acquiry_value",label:"Valeur d'acquisition du matériel"},
  {key:"code_immobilisation",label:"Code immobilisation du matériel	"},
  {key:"material_localisation",label:"Localisation du matériel	"},
  {key:"inventor",label:"Inventoriste	"},
  {key:"chief",label:"Chef d'inventaire	"},
  {key:"occupantType",label:"Type de l'occupant"},
  {key:"occupant",label:"Occupant"},
  {key:"material_designation_name",label:"Nom de désignation du matériel"},
  {key:"start_date_session",label:"Date de début de la session	"},
  {key:"end_date_session",label:"Date de fin de la session	"},
]


const keyLabelMaterialOptions = [
    {key:"created_at",label:"Date de d'enregistrement	"},
    {key:"status",label:"Statut du matériel	"},
    {key:"state",label:"Etat du matériel	"},
    {key:"materialModel",label:"Modèle du matériel	"},
    {key:"acquiry_date",label:"Date d'acquisition"},
    {key:"acquiry_value",label:"Valeur d'acquisition"},
    {key:"code_immobilisation",label:"Code immobilisation"},
    {key:"localisation",label:"Localisation"},
    {key:"designation_name",label:"Nom de désignation"},
  ]

const ShowInventory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [inventory, setInventory] = useState(null);
  const [material, setMaterial] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const inventoryId = location.state?.id;

  useEffect(() => {
    if (!inventoryId) {
      setError("ID de l'inventaire introuvable. Veuillez réessayer.");
      setLoading(false);
      setTimeout(() => navigate("/chief/all_inventories"), 1000);
    }
  }, [inventoryId, navigate]);
  

  useEffect(() => {
    if (!inventoryId) {
    setError("ID de l'inventaire introuvable. Veuillez réessayer.");
    setLoading(false);
    return navigate("/chief/all_inventories");
    }

    const fetchInventoryDetails = async () => {
    try {
        const response = await api.get(`/inventories/${inventoryId}`);
        if (response.data.status) {
        setInventory(response.data.inventory);
        setMaterial(response.data.material);
        
        } else {
        setError("Impossible de récupérer les informations de l'inventaire.");
        }
    } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
        setLoading(false);
    }
    };

    fetchInventoryDetails();
  }, [inventoryId, navigate]);

if (loading) {
    return <p>Chargement des données...</p>;
}

if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
}

  return (
    <>
      <Tabs>
        <TabList>
          <Tab>Caractéristiques d'un inventaire</Tab>
          <Tab>Gallerie inventaire</Tab>
          <Tab>Caractéristiques du matériel</Tab>
          <Tab>Gallerie matériel</Tab>
        </TabList>
        <TabPanel>
          <ListAllLabel element={inventory} keyLabelOptions={keyLabelOptions}/>
        </TabPanel>
        <TabPanel>
          <ListAllImage 
            image_down={inventory.material_image_down} 
            image_top={inventory.material_image_top}
            image_left={inventory.material_image_left}
            image_right={inventory.material_image_right}
          />
        </TabPanel>
        <TabPanel>
          <ListAllLabel element={material} keyLabelOptions={keyLabelMaterialOptions}/>
        </TabPanel>
        <TabPanel>
          <ListAllImage 
            image_down={material.image_down} 
            image_top={material.image_top}
            image_left={material.image_left}
            image_right={material.image_right}
          />
        </TabPanel>
      </Tabs>
    </>
  )
}

export default ShowInventory
