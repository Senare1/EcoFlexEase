import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import api from '../../../services/api';


const data = [
    {
        "id": "124",
        "name": "Session de Novembre",
        "Bon état": 17,
        "Usagé": 4,
        "Présent": 19,
        "Abscent": 10
    },
    {
        "id": "124",
        "name": "Session de Decembre",
        "En bon état": 1,
        "Usagé": 8,
        "Présent": 23,
        "Abscent": 1
    },
    {
        "id": "124",
        "name": "Session de Janvier",
        "En bon état": 4,
        "Usagé": 12,
        "Présent": 5,
        "Abscent": 11
    },
    {
        "id": "124",
        "name": "Session de Février",
        "En bon état": 18,
        "Usagé": 0,
        "Présent": 14,
        "Abscent": 5
    },
    {
        "id": "124",
        "name": "Session de Mars",
        "En bon état": 8,
        "Usagé": 28,
        "Présent": 9,
        "Abscent": 1
    },
    {
        "id": "124",
        "name": "Session de Avril",
        "En bon état": 7,
        "Usagé": 12,
        "Présent": 9,
        "Abscent": 4
    },

]


const SessionChart = () => {
    // const [data,setData] = useState([]);

    // useEffect(()=>{
    //     const fetchStatistics = async () => {
    //         try {
    //             const response = await api.get('commons/chiefStatistique');
    //             setData(response.data.states ?? []);
    //         } catch (error) {
    //             setData([]);
    //             console.log("Erreur de récupération des données",error)
    //         }
    //     }
    //     fetchStatistics();
    // },[])


    return (
        <section className="content">
            {console.log(data)}
            <div className="container-fluid">
                <div className="row mt-3">
                    <div className="col">
                        <div className="card card-primary">
                            <div className="card-header">
                                <h3 className="card-title">Statistiques sur l'état d'utilisation d'un matériel</h3>
                            </div>
                            <div className="row mx-auto my-3 table table-responsive">
                                <LineChart width={1200} height={450} data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />

                                    <Line type="monotone" dataKey="Bon état" stroke="#8884d8" />
                                    <Line type="monotone" dataKey="Usagé" stroke="#808080" />
                                    <Line type="monotone" dataKey="Présent" stroke="#82ca9d" />
                                    <Line type="monotone" dataKey="Abscent" stroke="#FF0000" />
                                </LineChart>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SessionChart;
