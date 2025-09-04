import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../services/api";
import ListAllLabel from "../../../components/ui/ListAllLabel";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";

const keyLabelOptions = [
  {key:'created_at',label:"Date d'enregistrement"},
  {key:'fullName',label:"Nom complet l'utilisateur"},
  {key:'email',label:"Email de l'utilisateur"},
  {key:'registerNumber',label:"Numéro matricule"},
]

const ShowUser = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [grantings, setGrantings] = useState([]);
  const [occupations, setOccupations] = useState([]);
  const [inventories, setInventories] = useState([]);
  const [offices, setOffices] = useState([]);

  // Récupération de l'ID depuis le state
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("ID de l'utilisateur introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/admin/all_users"); // Redirection si l'ID est manquant
    }

    const fetchUserDetails = async () => {
      try {
        const {data} = await api.get(`/users/${id}`);
        if (data.status) {
          setUser(data.user);
          setGrantings(data.all_grantings || []);
          setOccupations(data.occupations || []);
          setInventories(data.inventories || []);
          setOffices(data.offices || []);
        } else {
          setError("Impossible de récupérer les informations de l'utilisateur.");
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id, navigate]);

  if (loading) {
    return <p>Chargement des données...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <Tabs>
    <TabList>
      <Tab>Caractéristiques de l'utilisateur</Tab>
      <Tab>Tous ses bureaux occupés</Tab>
      <Tab>Tous les octrois bénéficiés</Tab>
    </TabList>
    <TabPanel>
        <ListAllLabel element={user} keyLabelOptions={keyLabelOptions} />
    </TabPanel>
    <TabPanel>
    <div className="row m-2 p-2">
        {offices?.length > 0 ?
            (offices.map((office) => (
                
            <div key={office.id} className="col-3 card border-secondary m-1" style={{width:"18rem",minHeight:"3rem"}}>
                <p className="card-title text-center text-info">{office.number}</p>
                <p className="card-content">{office.address}</p>
                <p className="card-footer">Département : {office.partition}</p>
            </div>
            ))):<p className='text-center text-danger p-2'>Aucun bureau occupé</p>
        }
    </div>
    </TabPanel>
    <TabPanel>
    <div className="row m-2 p-2">
        {grantings?.length > 0 ?
            (grantings.map((granting) => (
                
            <div key={granting.id} className="col-3 card border-secondary m-1" style={{width:"18rem",minHeight:"3rem"}}>
                <p className="card-title text-center text-info">{granting.granting_date}</p>
                <p className="card-content">{granting.granting_motive}</p>
                <p className="card-footer">{granting.expire_date}</p>
            </div>
            ))):<p className='text-center text-danger p-2'>Aucun octroi reçu</p>
        }
    </div>
    </TabPanel>
  </Tabs>
  );
};

export default ShowUser;
