import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import 'react-tabs/style/react-tabs.css';
import { Tabs,Tab, TabList, TabPanel } from 'react-tabs';
import ListAllLabel from '../../../components/ui/ListAllLabel';
import ListAllImage from '../../../components/ui/ListAllImage';
import ListAllInstanceLabel from '../../../components/ui/ListAllInstanceLabel';

const keyLabelOptions = [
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
  
const ShowMaterialWithTabs = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [material, setMaterial] = useState(null);
  const [grantings, setGrantings] = useState([]);
  const [inventories,setInventories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const materialId = location.state?.id;

  useEffect(() => {
    if (!materialId) {
      setError("ID du matériel introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/grant/all_materials");
    }},[materialId,navigate])

  useEffect(() => {
    if (!materialId) {
      setError("ID du matériel introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/grant/all_materials");
    }

    const fetchUserDetails = async () => {
      try {
        const response = await api.get(`/materials/${materialId}`);
        if (response.data.status) {
          setMaterial(response.data.material);
          setGrantings(response.data.grantings);
          setInventories(response.data.inventories)
        } else {
          setError("Impossible de récupérer les informations du matériel.");
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [materialId, navigate]);

  if (loading) return <p>Chargement des données...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;


  return (
    <>
    <Tabs>
        <TabList>
            <Tab>Caractéristiques du matériel</Tab>
            <Tab>Gallerie du matériel</Tab>
            <Tab>Tous les octrois</Tab>
            <Tab>Tous les inventaires</Tab>
        </TabList>
        <TabPanel>
            <ListAllLabel element={material} keyLabelOptions={keyLabelOptions} />
        </TabPanel>
        <TabPanel>
          <ListAllImage 
            image_down={material.image_down} 
            image_top={material.image_top}
            image_left={material.image_left}
            image_right={material.image_right}
          />
        </TabPanel>
        <TabPanel>
          <ListAllInstanceLabel 
            elements={grantings}
            show_url={"/grant/show_granting"}
            keyLabels={[{label:"Date d'octroi",value:"granting_date"}]}
          />
        </TabPanel>
        <TabPanel>
          <ListAllInstanceLabel
            elements={inventories} 
            show_url={"/chief/show_inventory"}
            keyLabels={[{label:"Date de réalisation",value:"inventory_date"}]}
          />
        </TabPanel>
    </Tabs>
    <div className="row mx-auto my-2 card-footer d-flex justify-content-between">
        <div className="d-flex justify-content-between">
            <button className="btn btn-secondary" onClick={() => navigate(`/grant/all_materials`)}>
                Retour à la liste
            </button>
            <button className="btn btn-info" onClick={() => navigate(``)}>
                {grantings?.length >0 ? "Ré-attribuer":"Octroyer"}
            </button>
        </div>
    </div>
    </>
  )
}

export default ShowMaterialWithTabs
